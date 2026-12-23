import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export statique : l'hébergement Apache de bongolavamaitso.mg sert directement les fichiers
  output: "export",
  // Génère des dossiers avec index.html (/cfb/, /news/, ...) compatibles Apache
  trailingSlash: true,
  // Les images de public/img sont déjà converties en WebP optimisés (voir scripts/optimize-images.py)
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  // L'hébergement (CloudLinux LVE) limite le nombre de threads : on limite les workers
  experimental: {
    cpus: 1,
  },
  // La vérification TypeScript est lancée séparément (npx tsc --noEmit)
  // pour éviter de lancer un processus supplémentaire pendant le build.
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
