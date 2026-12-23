export const SITE_URL = "https://bongolavamaitso.mg";
export const SITE_NAME = "Bongolava Maitso";
export const CONTACT_EMAIL = "cyprien@bongolavamaitso.mg";
export const CONTACT_PHONE = "+261 34 73 805 99";
export const CONTACT_PHONE_HREF = "tel:+261347380599";

export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/cfb", label: "Le corridor" },
  { href: "/gestion", label: "Gestion" },
  { href: "/autres", label: "Activités" },
  { href: "/news", label: "Projets" },
  { href: "/contact", label: "Contact" },
];

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  themes: string[];
  year: string;
  image: string;
  excerpt: string;
  href: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "assessment",
    title:
      "Assessment of the population Erymnochelys madagascariensis in the lakes inside the protected area Corridor Forestier Bongolava",
    shortTitle: "Recensement de la tortue « Biara »",
    category: "Biodiversité",
    themes: ["Biodiversité", "Zones humides"],
    year: "2020",
    image: "/img/bio2.webp",
    excerpt:
      "Inventaire de la tortue Erymnochelys madagascariensis dans dix lacs de l'aire protégée, avec l'appui de Global Wildlife Conservation.",
    href: "/news/assessment/",
  },
  {
    slug: "protection",
    title:
      "Protection strategy for forest fragments in the protected area Corridor Forestier Bongolava in collaboration with the community",
    shortTitle: "Protection des fragments forestiers",
    category: "Forêt",
    themes: ["Forêt", "Communauté"],
    year: "2020",
    image: "/img/bio3.webp",
    excerpt:
      "Recensement des occupants, pépinière communautaire et reforestation : 6 873 jeunes plants mis en terre avec les communautés riveraines.",
    href: "/news/protection/",
  },
  {
    slug: "securisation",
    title:
      "Sécurisation des populations de lémuriens dans l'aire protégée du Corridor Forestier Bongolava",
    shortTitle: "Sécurisation des lémuriens",
    category: "Faune",
    themes: ["Faune", "Communauté"],
    year: "2021",
    image: "/img/haz3.webp",
    excerpt:
      "Inventaire des huit espèces de lémuriens du corridor, formation des équipes et installation de pare-feu avec les communautés.",
    href: "/news/securisation/",
  },
];

export type GalleryItem = {
  id: number;
  src: string;
  alt: string;
};

export const TEAM_GALLERY: GalleryItem[] = [
  { id: 1, src: "/img/equi-1.webp", alt: "Équipe de Bongolava Maitso lors d'une sortie de terrain" },
  { id: 2, src: "/img/equi-2.webp", alt: "Membres de l'équipe en réunion de travail" },
  { id: 3, src: "/img/equi-3.webp", alt: "Sensibilisation des communautés riveraines" },
  { id: 4, src: "/img/equi-4.webp", alt: "Équipe du corridor forestier Bongolava" },
  { id: 5, src: "/img/equi-5.webp", alt: "Travaux de suivi écologique sur le terrain" },
  { id: 6, src: "/img/equi-6.webp", alt: "Action de reboisement avec les communautés locales" },
];

export const FAUNA_GALLERY: GalleryItem[] = [
  { id: 1, src: "/img/haz2.webp", alt: "Lémurien dans l'aire protégée du corridor forestier Bongolava" },
  { id: 2, src: "/img/haz3.webp", alt: "Faune de Bongolava dans son habitat naturel" },
  { id: 3, src: "/img/haz4.webp", alt: "Espèce animale endémique du corridor forestier" },
  { id: 4, src: "/img/bio2.webp", alt: "Paysage forestier de l'aire protégée Bongolava" },
  { id: 5, src: "/img/bio3.webp", alt: "Habitat naturel dans le corridor forestier Bongolava" },
  { id: 6, src: "/img/bio5.webp", alt: "Forêt sèche décidue du corridor forestier Bongolava" },
  { id: 7, src: "/img/bio6.webp", alt: "Végétation du corridor forestier Bongolava" },
  { id: 8, src: "/img/abou-11.webp", alt: "Paysage de l'aire protégée Bongolava" },
];

export const NEWS_PROJECTS = PROJECTS;
