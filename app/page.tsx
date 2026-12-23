import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Cta from "./components/Cta";
import ExpandPanels, { type PanelItem } from "./components/ExpandPanels";
import Hero from "./components/Hero";
import { PROJECTS, SITE_URL } from "./content";

export const metadata: Metadata = {
  title: "Bongolava Maitso — Aire Protégée du Corridor Forestier Bongolava",
  description:
    "Fikambanana Bongolava Maitso gère l'Aire Protégée du Corridor Forestier Bongolava (60 589 ha, région Sofia, Madagascar) : biodiversité, reboisement et développement des communautés locales.",
  alternates: { canonical: "/" },
};

const actions: PanelItem[] = [
  {
    id: "gestion",
    number: "01",
    title: "Gestion de l'aire protégée",
    description:
      "Mise en œuvre du plan de gestion, zonage et transferts de gestion avec les communautés riveraines.",
    image: "/img/haz3.webp",
    href: "/gestion/",
    linkLabel: "Notre gestion",
  },
  {
    id: "suivi",
    number: "02",
    title: "Suivi écologique et inventaires",
    description:
      "Suivi de la faune et de la flore, recensement des lémuriens, tortues et habitats forestiers.",
    image: "/img/equi-3.webp",
    href: "/news/",
    linkLabel: "Nos études",
  },
  {
    id: "reboisement",
    number: "03",
    title: "Reboisement et pépinière",
    description:
      "Production de jeunes plants et restauration des zones dégradées avec les habitants du corridor.",
    image: "/img/equi-1.webp",
    href: "/gestion/",
    linkLabel: "Voir la démarche",
  },
  {
    id: "communautes",
    number: "04",
    title: "Sensibilisation et appui local",
    description:
      "Animation communautaire, formation et appui aux activités économiques alternatives des familles.",
    image: "/img/equi-6.webp",
    href: "/autres/",
    linkLabel: "Nos activités",
  },
  {
    id: "recherche",
    number: "05",
    title: "Recherche et partenariats",
    description:
      "Études scientifiques, cartographie participative et collaboration avec les universités et ONG.",
    image: "/img/bio3.webp",
    href: "/news/",
    linkLabel: "Lire les études",
  },
];

const results: PanelItem[] = [
  {
    id: "superficie",
    number: "01",
    title: "Superficie protégée",
    description:
      "Un corridor forestier géré avec les communes de Mampikony et Port-Bergé, dans la région Sofia.",
    image: "/img/haz2.webp",
    href: "/cfb/",
    stat: "60 589 ha",
    statLabel: "Aire protégée gérée",
    linkLabel: "Le corridor",
  },
  {
    id: "lacs",
    number: "02",
    title: "Lacs suivis",
    description:
      "Inventaires de la tortue « Biara » (Erymnochelys madagascariensis), espèce menacée des zones humides.",
    image: "/img/bio1.webp",
    href: "/news/assessment/",
    stat: "10",
    statLabel: "Lacs inventoriés",
    linkLabel: "L'étude",
  },
  {
    id: "lemuriens",
    number: "03",
    title: "Espèces de lémuriens",
    description:
      "Recensement et sécurisation des populations de lémuriens du corridor forestier.",
    image: "/img/bio2.webp",
    href: "/news/securisation/",
    stat: "8",
    statLabel: "Espèces recensées",
    linkLabel: "L'étude",
  },
  {
    id: "plants",
    number: "04",
    title: "Jeunes plants mis en terre",
    description:
      "Pépinière communautaire et reforestation des fragments forestiers dégradés.",
    image: "/img/equi-1.webp",
    href: "/news/protection/",
    stat: "6 873",
    statLabel: "Plants plantés avec les riverains",
    linkLabel: "L'étude",
  },
];

const timeline = [
  {
    year: "1961",
    title: "Les premiers classements",
    text: "Les forêts du corridor sont classées pour protéger les bassins versants et les ressources naturelles de la région Sofia.",
  },
  {
    year: "2015",
    title: "Naissance de l'aire protégée",
    text: "Le Corridor Forestier Bongolava obtient le statut d'aire protégée de catégorie V, gérée avec les communautés locales.",
  },
  {
    year: "Aujourd'hui",
    title: "Une gestion partagée",
    text: "Fikambanana Bongolava Maitso coordonne le suivi écologique, le reboisement et le développement communautaire.",
  },
];

const stats = [
  { value: "60 589", label: "hectares protégés" },
  { value: "7", label: "communes rurales" },
  { value: "54", label: "fokontany riverains" },
  { value: "8", label: "espèces de lémuriens" },
];

export default function Home() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Projets de Bongolava Maitso",
    itemListElement: PROJECTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.shortTitle,
      url: `${SITE_URL}${p.href}`,
    })),
  };

  const miniProjects = PROJECTS.slice(0, 2);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
      />

      <Hero />

      {/* 1. Découvrir : texte à gauche, image carrée et mini-cartes à droite */}
      <section id="decouvrir" className="container-x scroll-mt-6 pt-20 sm:pt-28">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <p className="eyebrow">Découvrir le corridor</p>
            <h2 className="display text-[clamp(2.2rem,1.4rem+3vw,3.9rem)] text-ink">
              Découvrir Bongolava avec{" "}
              <span className="script text-[1.1em]">nous</span>
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-muted">
              60 589 hectares de forêt sèche décidue, à cheval entre Mampikony
              et Port-Bergé. Découvrez une aire protégée gérée avec les
              communautés riveraines, entre suivi scientifique et développement
              local.
            </p>
            <ul className="grid gap-3 text-[14px] text-soft sm:grid-cols-2">
              {[
                "Forêt sèche et zones humides",
                "Lémuriens, tortues et oiseaux",
                "Gestion communautaire",
                "Reboisement et pépinière",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="size-1.5 shrink-0 rounded-full bg-leaf" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link href="/cfb/" className="btn btn-primary">
                Explorer le corridor
              </Link>
              <Link href="/news/" className="btn btn-outline">
                Nos études
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative overflow-hidden rounded-[26px] sm:row-span-2">
              <Image
                src="/img/2.webp"
                alt="Paysage forestier du corridor Bongolava"
                width={800}
                height={1000}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="aspect-[4/3] h-full w-full object-cover sm:aspect-[4/5]"
              />
            </div>
            {miniProjects.map((project) => (
              <Link
                key={project.slug}
                href={project.href}
                className="group relative isolate flex min-h-[180px] flex-col justify-end overflow-hidden rounded-[26px] p-4 text-white"
              >
                <Image
                  src={project.image}
                  alt={project.shortTitle}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-scrim via-scrim/40 to-transparent" />
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-leaf">
                  {project.category} · {project.year}
                </span>
                <span className="mt-1 font-display text-[16px] font-medium leading-tight">
                  {project.shortTitle}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Ce que nous faisons */}
      <section id="actions" className="container-x scroll-mt-6 pt-20 sm:pt-28">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">Ce que nous faisons</p>
            <h2 className="h2-display display max-w-2xl text-ink">
              Des actions concrètes,{" "}
              <span className="script text-[1.1em]">sur le terrain</span>
            </h2>
          </div>
          <p className="max-w-sm text-[14px] leading-relaxed text-muted">
            Nous agissons dans une démarche durable et transparente, avec les
            habitants et les partenaires du territoire.
          </p>
        </div>
        <div className="mt-10">
          <ExpandPanels items={actions} variant="cards" label="Nos domaines d'action" />
        </div>
      </section>

      {/* 3. Bande verte : résultats mesurables */}
      <section id="resultats" className="mt-20 bg-canopy-2 py-20 text-white sm:mt-28 sm:py-28">
        <div className="container-x scroll-mt-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-4">
              <p className="eyebrow eyebrow-dark">Nos résultats</p>
              <h2 className="h2-display display max-w-2xl text-white">
                De l&apos;engagement à des résultats{" "}
                <span className="script text-[1.1em] text-leaf">mesurables</span>
              </h2>
            </div>
            <p className="max-w-sm text-[14px] leading-relaxed text-on-dark/70">
              Quelques chiffres clés de notre gestion de l&apos;aire protégée
              et de notre travail avec les communautés riveraines.
            </p>
          </div>
          <div className="mt-10">
            <ExpandPanels items={results} variant="panels" label="Chiffres clés" />
          </div>
        </div>
      </section>

      {/* 3bis. Bande verte : titre script, statistiques et chronologie */}
      <section className="bg-canopy py-20 text-white sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <p className="eyebrow eyebrow-dark">Notre mission</p>
            <h2 className="display text-[clamp(2.2rem,1.4rem+3vw,3.8rem)] leading-[1.02] text-white">
              Nous protégeons la forêt{" "}
              <span className="script text-[1.15em] text-leaf">et la faune</span>
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-on-dark/75">
              Fikambanana Bongolava Maitso est une association locale à but non
              lucratif. Elle gère l&apos;Aire Protégée du Corridor Forestier
              Bongolava et accompagne le développement des communautés de la
              région Sofia.
            </p>
            <dl className="mt-2 grid grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:grid-cols-4 lg:grid-cols-2">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <dt className="order-2 text-[13px] text-on-dark/65">{stat.label}</dt>
                  <dd className="order-1 font-display text-[clamp(1.8rem,1.4rem+1.6vw,2.6rem)] font-medium leading-none text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <ol className="relative flex flex-col gap-8 border-l border-white/15 pl-7">
            {timeline.map((item) => (
              <li key={item.year} className="relative">
                <span
                  className="absolute -left-[35px] top-1.5 size-2.5 rounded-full bg-leaf ring-4 ring-canopy"
                  aria-hidden="true"
                />
                <p className="font-display text-[13px] font-semibold uppercase tracking-[0.12em] text-leaf">
                  {item.year}
                </p>
                <h3 className="mt-1.5 font-display text-[22px] font-medium text-white">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-on-dark/70">
                  {item.text}
                </p>
              </li>
            ))}
            <li className="relative">
              <Link href="/cfb/" className="btn btn-light">
                Notre histoire
              </Link>
            </li>
          </ol>
        </div>
      </section>

      <Cta />
    </>
  );
}
