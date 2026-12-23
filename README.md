# Bongolava Maitso — site Next.js

Site officiel de **Bongolava Maitso**, publié sur [bongolavamaitso.mg](https://bongolavamaitso.mg/) (et `www.bongolavamaitso.mg`).

## Design et contenu

Le site reprend le langage visuel du template conservation « Canopy Trust » :

- **En-tête à 2 niveaux** : barre utilitaire verte, puis navigation en verre au-dessus du hero.
- **Hero plein cadre** : photo en zoom lent, titre display (Inter Tight) avec mot manuscrit (Caveat Brush), palette forêt `#103d31` / feuille `#3fa074` / brume `#f3f5f2`.
- **Ce que nous faisons** (accueil) : panneaux extensibles (5 domaines d'action).
- **Résultats mesurables** (accueil) : bande verte avec 4 panneaux photo et chiffres clés.
- **Trouver un projet** (`/news/`) : filtre par thème et recherche par mot-clé.
- **Galerie** avec visionneuse accessible (clavier : Échap, flèches).
- **SEO** : métadonnées par page, Open Graph / Twitter, `sitemap.xml`, `robots.txt`, manifest, données structurées JSON-LD (NGO, ItemList), 404 personnalisée.
- **Accessibilité** : lien d'évitement, contrastes, `aria-*`, focus visible, animations `prefers-reduced-motion`.

## Performance

- **Zéro bibliothèque d'animation** : framer-motion a été retiré, les animations d'apparition utilisent le CSS scroll-driven.
- **Images WebP optimisées** dans `public/img/` (≈ 2,3 Mo au total, contre ≈ 125 Mo pour les originaux). Pour régénérer après ajout d'images :

  ```bash
  python scripts/optimize-images.py   # nécessite Pillow
  ```

  Le script crée les `.webp` et `public/og.jpg` (1200×630) ; supprimez ensuite les originaux.
- Composants serveur par défaut ; le JavaScript client est limité à la navigation mobile, la galerie, le filtre de projets et le formulaire de contact.

## Architecture de production

Le site est compilé en **export statique** (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }` dans `next.config.ts`).

- L'hébergement est un mutualisé cPanel/DirectAdmin + Apache (pas de serveur Node/Passenger).
- Apache sert directement le dossier `~/public_html` (lien symbolique vers `~/domains/bongolavamaitso.mg/public_html`).
- Il n'y a **aucun processus Node à démarrer ou redémarrer** : publier les fichiers de `out/` suffit à mettre le site à jour.
- `deploy/.htaccess` est la source de vérité du `.htaccess` publié : règles Apache, `DirectoryIndex`, 404, cache des assets, compression (deflate/brotli), en-têtes de sécurité et types WebP.

## Déploiement

Depuis le serveur, dans `~/bongo` :

```bash
./deploy.sh
```

Le script effectue, dans cet ordre :

1. Verrou (`flock`) pour empêcher deux déploiements concurrents.
2. `git pull --ff-only origin main` pour récupérer la dernière version (désactivable avec `--no-pull`).
3. `npm ci` si nécessaire, puis `npm run lint` et `npx tsc --noEmit` (`--skip-checks` pour dépanneur).
4. `next build --webpack` avec 1 worker et `taskset` sur le CPU le moins chargé : l'hébergement CloudLinux LVE limite les threads (~100), un build parallèle échoue avec `EAGAIN` / `pthread_create`. Jusqu'à 3 tentatives automatiques.
5. Écriture de `out/deploy-version.json` contenant le commit et la date du build.
6. Sauvegarde de la version en ligne dans `~/backups/deploy-<date>.tar.gz` (5 dernières conservées).
7. Remplacement uniquement des fichiers gérés par l'export (grâce à `.deploy-manifest`) : `.htaccess`, `myadmin/`, `cgi-bin/`, `test/`, `*.shtml` et `.well-known/` sont préservés.
8. Copie de `out/` + `deploy/.htaccess` dans `public_html/`.
9. **Vérification HTTP en ligne** : `deploy-version.json` doit correspondre au commit local, toutes les pages et assets répondent 200, et le titre contient « Bongolava Maitso ». En cas d'échec, la sauvegarde est restaurée automatiquement.

Tout est journalisé dans `~/deploy.log`.

### Mise à jour automatique à chaque push (cron)

```bash
crontab -e
# Toutes les 5 minutes :
*/5 * * * * /home/bongola3/bongo/scripts/check-updates.sh >> /home/bongola3/deploy.log 2>&1
```

### Développement local

Node 20+ requis. Sur cet hébergement, Node 22 se trouve dans `/opt/alt/alt-nodejs22/root/usr/bin` :

```bash
export PATH=/opt/alt/alt-nodejs22/root/usr/bin:$PATH
npm ci
npm run dev      # http://localhost:3000
npm run check    # ESLint + TypeScript
npm run build    # export statique dans out/
```

## Ressources

- [Documentation Next.js](https://nextjs.org/docs)
- [Export statique Next.js](https://nextjs.org/docs/app/guides/static-exports)
