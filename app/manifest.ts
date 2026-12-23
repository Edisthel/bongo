import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bongolava Maitso — Aire Protégée du Corridor Forestier Bongolava",
    short_name: "Bongolava Maitso",
    description:
      "Gestion durable de l'Aire Protégée du Corridor Forestier Bongolava et développement des communautés locales à Madagascar.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f5f1",
    theme_color: "#1c4232",
    lang: "fr",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
