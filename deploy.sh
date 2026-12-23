#!/usr/bin/env bash
# Déploiement de l'export statique Next.js vers le document root Apache de bongolavamaitso.mg.
#
# Usage :
#   ./deploy.sh                  # récupère les dernières modifications git, build et publie
#   ./deploy.sh --no-pull        # déploie l'état local sans git pull
#   ./deploy.sh --skip-checks    # ignore lint/tsc (dépannage uniquement)
#
# Le site est un export statique : il n'y a aucun serveur Node à redémarrer.
# Apache sert directement public_html ; la vérification HTTP en fin de script garantit
# que la version fraîchement compilée est bien celle servie en ligne.
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WEB_ROOT="${WEB_ROOT:-/home/bongola3/public_html}"
DOMAIN="${DOMAIN:-bongolavamaitso.mg}"
BACKUP_DIR="${BACKUP_DIR:-/home/bongola3/backups}"
KEEP_BACKUPS=5
NODE_ALT_BIN="/opt/alt/alt-nodejs22/root/usr/bin"
LOG_FILE="${LOG_FILE:-$HOME/deploy.log}"

PULL=1
RUN_CHECKS=1
for arg in "$@"; do
  case "$arg" in
    --no-pull) PULL=0 ;;
    --skip-checks) RUN_CHECKS=0 ;;
    -h|--help)
      echo "Usage: $0 [--no-pull] [--skip-checks]"
      exit 0 ;;
    *) echo "Option inconnue: $arg" >&2; exit 2 ;;
  esac
done

log() { printf '[%s] %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*" | tee -a "$LOG_FILE"; }
die() { log "ERREUR: $*"; exit 1; }

# Verrou : évite deux déploiements simultanés (cron + exécution manuelle)
mkdir -p "$(dirname "$LOG_FILE")" "$BACKUP_DIR" "$WEB_ROOT"
exec 9>"$REPO_DIR/.deploy.lock"
flock -n 9 || die "Un déploiement est déjà en cours (lock: $REPO_DIR/.deploy.lock)"

log "=== Déploiement démarré ==="

# Node 22 (cPanel Alternative NodeJS) si node absent du PATH
if ! command -v node >/dev/null 2>&1 && [ -x "$NODE_ALT_BIN/node" ]; then
  export PATH="$NODE_ALT_BIN:$PATH"
fi
command -v node >/dev/null 2>&1 || die "Node.js introuvable (ajuster NODE_ALT_BIN ou le PATH)"
log "Node: $(node -v) | npm: $(npm -v)"

cd "$REPO_DIR"

# 1. Récupération de la dernière version (repo GitHub = source de vérité)
if [ "$PULL" -eq 1 ]; then
  log "Récupération des dernières modifications depuis origin/main..."
  git fetch --quiet origin main
  if [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ]; then
    git pull --ff-only --quiet origin main || die "git pull a échoué (travail local non commité ?)"
  fi
fi
COMMIT="$(git rev-parse HEAD)"
log "Version à déployer: ${COMMIT:0:12}"

# 2. Dépendances
if [ ! -d node_modules ] || [ package-lock.json -nt node_modules/.package-lock.json ]; then
  log "Installation des dépendances (npm ci)..."
  npm ci --no-audit --no-fund
fi

# 3. Vérifications qualité avant publication
if [ "$RUN_CHECKS" -eq 1 ]; then
  log "Vérification ESLint..."
  npm run lint -- --no-error-on-unmatched-pattern
  log "Vérification TypeScript..."
  npx tsc --noEmit
fi

# 4. Choix d'un CPU peu chargé et build statique avec limitation des threads
#    (l'hébergement CloudLinux LVE ~100 threads ne supporte pas les builds parallèles)
choose_cpu() {
  if [ -n "${BUILD_CPU:-}" ]; then echo "$BUILD_CPU"; return; fi
  if [ ! -r /proc/stat ] || ! command -v taskset >/dev/null 2>&1; then echo ""; return; fi
  local stat1 stat2
  stat1="$(mktemp)"; stat2="$(mktemp)"
  cp /proc/stat "$stat1"
  sleep 0.3
  cp /proc/stat "$stat2"
  awk '
    NR==FNR {
      if ($1 ~ /^cpu[0-9]+$/) {
        idle1[$1]=$5+$6; total1[$1]=$2+$3+$4+$5+$6+$7+$8+$9;
      }
      next
    }
    $1 ~ /^cpu[0-9]+$/ {
      idle2=$5+$6; total2=$2+$3+$4+$5+$6+$7+$8+$9;
      busy=(total2-total1[$1])-(idle2-idle1[$1]);
      if (!(seen++) || busy < best) { best=busy; cpu=$1 }
    }
    END { sub(/^cpu/, "", cpu); print cpu }
  ' "$stat1" "$stat2"
  rm -f "$stat1" "$stat2"
}

CPU="$(choose_cpu)"
if [ -n "$CPU" ]; then
  log "Build sur CPU $CPU (taskset), 1 worker, webpack..."
else
  log "Build 1 worker, webpack (taskset indisponible)..."
fi

export NEXT_TELEMETRY_DISABLED=1
export UV_THREADPOOL_SIZE=1
export RAYON_NUM_THREADS=1
export TOKIO_WORKER_THREADS=1

BUILD_OK=0
for attempt in 1 2 3; do
  log "Build tentative $attempt/3..."
  BUILD_CMD=(npx next build --webpack)
  if [ -n "$CPU" ] && command -v taskset >/dev/null 2>&1; then
    BUILD_CMD=(taskset -c "$CPU" "${BUILD_CMD[@]}")
  fi
  if timeout 420 "${BUILD_CMD[@]}" >>"$LOG_FILE" 2>&1; then
    BUILD_OK=1
    break
  fi
  log "Échec du build (tentative $attempt) — voir $LOG_FILE"
  # Nettoie d'éventuels workers Next.js orphelins avant de réessayer
  pkill -9 -f 'next/dist/compiled/jest-worker/processChild.js' 2>/dev/null || true
  CPU=$(( (${CPU:-0} + 1) % $(nproc) ))
  sleep 3
done
[ "$BUILD_OK" -eq 1 ] || die "Le build Next.js a échoué après 3 tentatives ; site en ligne inchangé"
[ -f out/index.html ] || die "Export out/index.html manquant après le build"

# 5. Marqueur de version inclus dans l'export pour prouver que le site sert bien cette version
BUILT_AT="$(date -u '+%Y-%m-%dT%H:%M:%SZ')"
cat > out/deploy-version.json <<EOF
{"commit":"$COMMIT","built_at":"$BUILT_AT","domain":"$DOMAIN"}
EOF

NEW_LIST="$(mktemp)"
(cd out && find . -type f -printf '%P\n' | sort) > "$NEW_LIST"
mapfile -t NEW_FILES < "$NEW_LIST"
rm -f "$NEW_LIST"
[ "${#NEW_FILES[@]}" -gt 0 ] || die "Aucun fichier produit dans out/"

# 6. Sauvegarde de la version actuellement en ligne (avant tout changement)
STAMP="$(date '+%Y%m%d-%H%M%S')"
BACKUP_FILE="$BACKUP_DIR/deploy-$STAMP.tar.gz"
MANIFEST="$WEB_ROOT/.deploy-manifest"
BACKUP_LIST="$(mktemp)"
trap 'rm -f "$BACKUP_LIST"' EXIT

if [ -f "$MANIFEST" ]; then
  cp "$MANIFEST" "$BACKUP_LIST"
else
  # Premier déploiement via ce script : on protège les fichiers hors cPanel/Apache
  (cd "$WEB_ROOT" && find . -type f \
      ! -path './.htaccess' \
      ! -path './.deploy-manifest' \
      ! -path './myadmin/*' ! -path './cgi-bin/*' ! -path './test/*' \
      ! -path './.well-known/*' ! -name '*.shtml' -printf '%P\n') > "$BACKUP_LIST"
fi
printf '.htaccess\n.deploy-manifest\n' >> "$BACKUP_LIST"
sort -u -o "$BACKUP_LIST" "$BACKUP_LIST"

(cd "$WEB_ROOT" && tar -czf "$BACKUP_FILE" -T "$BACKUP_LIST" 2>/dev/null) || true
log "Sauvegarde: $BACKUP_FILE"

# 7. Suppression des anciens fichiers déployés (préserve .htaccess, myadmin, cgi-bin, test, *.shtml)
while IFS= read -r old; do
  [ -n "$old" ] || continue
  case "$old" in
    .htaccess|.deploy-manifest|.well-known/*|myadmin/*|cgi-bin/*|test/*|*.shtml) continue ;;
  esac
  rm -f -- "$WEB_ROOT/$old"
done < "$BACKUP_LIST"
find "$WEB_ROOT" -mindepth 1 -depth -type d -empty \
  ! -path "$WEB_ROOT/myadmin*" ! -path "$WEB_ROOT/cgi-bin*" \
  ! -path "$WEB_ROOT/test*" ! -path "$WEB_ROOT/.well-known*" -delete 2>/dev/null || true

# 8. Publication de la nouvelle version + .htaccess versionné
cp -a out/. "$WEB_ROOT/"
cp -f "$REPO_DIR/deploy/.htaccess" "$WEB_ROOT/.htaccess"
printf '%s\n' "${NEW_FILES[@]}" > "$MANIFEST"
log "Publié: ${#NEW_FILES[@]} fichiers dans $WEB_ROOT"

# Rotation des sauvegardes
find "$BACKUP_DIR" -maxdepth 1 -name 'deploy-*.tar.gz' -printf '%T@ %p\n' \
  | sort -rn | tail -n +$((KEEP_BACKUPS + 1)) | cut -d' ' -f2- | xargs -r rm -f

# 9. Vérification en ligne : la version servie doit correspondre au commit déployé
verify_live() {
  local remote_version local_version asset status title
  remote_version="$(curl -fsS --max-time 20 "https://$DOMAIN/deploy-version.json")" \
    || return 1
  local_version="$(cat out/deploy-version.json)"
  [ "$(echo "$remote_version" | tr -d ' \n')" = "$(echo "$local_version" | tr -d ' \n')" ] \
    || { log "Version en ligne différente: $remote_version"; return 1; }

  for path in "/" "/gestion/" "/cfb/" "/autres/" "/news/" "/contact/" "/sitemap.xml" "/robots.txt" "/img/1.webp"; do
    status="$(curl -sS -o /dev/null -w '%{http_code}' --max-time 20 "https://$DOMAIN$path")" \
      || return 1
    [ "$status" = "200" ] || { log "HTTP $status sur $path"; return 1; }
  done

  asset="$(grep -o '/_next/static/[^"'"'"']*' out/index.html | head -1 || true)"
  if [ -n "$asset" ]; then
    status="$(curl -sS -o /dev/null -w '%{http_code}' --max-time 20 "https://$DOMAIN$asset")" \
      || return 1
    [ "$status" = "200" ] || { log "HTTP $status sur $asset"; return 1; }
  fi

  title="$(curl -fsS --max-time 20 "https://$DOMAIN/" | grep -o '<title>[^<]*</title>' | head -1 || true)"
  case "$title" in *"Bongolava Maitso"*) ;; *) log "Titre inattendu: $title"; return 1 ;; esac
  return 0
}

if ! verify_live; then
  log "Vérification échouée — restauration de la sauvegarde $BACKUP_FILE"
  while IFS= read -r old; do
    [ -n "$old" ] || continue
    case "$old" in .deploy-manifest) continue ;; esac
    rm -f -- "$WEB_ROOT/$old"
  done < "$BACKUP_LIST"
  tar -xzf "$BACKUP_FILE" -C "$WEB_ROOT"
  die "Déploiement annulé et version précédente restaurée"
fi

log "OK: https://$DOMAIN/ sert la version ${COMMIT:0:12} ($BUILT_AT)"
log "=== Déploiement terminé ==="
