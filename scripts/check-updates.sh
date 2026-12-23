#!/usr/bin/env bash
# Vérification périodique (cron) : déploie automatiquement dès qu'un commit
# est disponible sur origin/main. Ne relance rien si le site est à jour.
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_DIR"

if ! git fetch --quiet origin main; then
  echo "[$(date '+%F %T')] Échec git fetch origin/main" >&2
  exit 1
fi

if [ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ]; then
  exit 0
fi

echo "[$(date '+%F %T')] Nouvelle version détectée, lancement du déploiement"
exec "$REPO_DIR/deploy.sh"
