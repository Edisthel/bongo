import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Cta from "./components/Cta";
import Hero from "./components/Hero";
import ImpactPanels, { type ImpactItem } from "./components/ImpactPanels";
import WhatWeDo, { type WhatWeDoItem } from "./components/WhatWeDo";
import { PROJECTS, SITE_URL } from "./content";

export const metadata: Metadata = {
  title: "Bongolava Maitso — Aire Protégée du Corridor Forestier Bongolava",
  description:
    "Fikambanana Bongolava Maitso gère l'Aire Protégée du Corridor Forestier Bongolava (60 589 ha, région Sofia, Madagascar) : biodiversité, reboisement et développement des communautés locales.",
  alternates: { canonical: "/" },
};

const actions: WhatWeDoItem[] = [
  {
    id: "gestion",
    title: "Aire protégée",
    description:
      "Mise en œuvre du plan de gestion, zonage et transferts de gestion avec les communautés riveraines.",
    image: "/img/haz3.webp",
    href: "/gestion/",
    linkLabel: "Notre gestion",
  },
  {
    id: "suivi",
    title: "Suivi écologique",
    description:
      "Suivi de la faune et de la flore, recensement des lémuriens, tortues et habitats forestiers.",
    image: "/img/equi-3.webp",
    href: "/news/",
    linkLabel: "Nos études",
  },
  {
    id: "reboisement",
    title: "Reboisement",
    description:
      "Production de jeunes plants et restauration des zones dégradées avec les habitants du corridor.",
    image: "/img/equi-1.webp",
    href: "/gestion/",
    linkLabel: "Voir la démarche",
  },
  {
    id: "communautes",
    title: "Appui local",
    description:
      "Animation communautaire, formation et appui aux activités économiques alternatives des familles.",
    image: "/img/equi-6.webp",
    href: "/autres/",
    linkLabel: "Nos activités",
  },
  {
    id: "recherche",
    title: "Recherche",
    description:
      "Études scientifiques, cartographie participative et collaboration avec les universités et ONG.",
    image: "/img/bio3.webp",
    href: "/news/",
    linkLabel: "Lire les études",
  },
];

const results: ImpactItem[] = [
  {
    id: "superficie",
    number: "01",
    title: "Superficie protégée",
    stat: "60 589",
    unit: "hectares",
    description:
      "Un corridor forestier géré avec les communes de Mampikony et Port-Bergé, dans la région Sofia.",
    image: "/img/haz2.webp",
  },
  {
    id: "lacs",
    number: "02",
    title: "Lacs suivis",
    stat: "10",
    unit: "lacs inventoriés",
    description:
      "Inventaires de la tortue « Biara » (Erymnochelys madagascariensis), espèce menacée des zones humides.",
    image: "/img/bio1.webp",
  },
  {
    id: "lemuriens",
    number: "03",
    title: "Lémuriens",
    stat: "8",
    unit: "espèces recensées",
    description:
      "Recensement et sécurisation des populations de lémuriens du corridor forestier.",
    image: "/img/bio2.webp",
  },
  {
    id: "plants",
    number: "04",
    title: "Jeunes plants",
    stat: "6 873",
    unit: "plants mis en terre",
    description:
      "Pépinière communautaire et reforestation des fragments forestiers dégradés.",
    image: "/img/equi-1.webp",
  },
];

const timeline = [
  {
    year: "1961",
    title: "Les premiers classements",
    text: "Les forêts du corridor sont classées pour protéger les bassins versants et les ressources naturelles de la région Sofia.",
    image: "/img/equi-3.webp",
  },
  {
    year: "2015",
    title: "Naissance de l'aire protégée",
    text: "Le Corridor Forestier Bongolava obtient le statut d'aire protégée de catégorie V, gérée avec les communautés locales.",
    image: "/img/equi-1.webp",
  },
  {
    year: "Aujourd'hui",
    title: "Une gestion partagée",
    text: "Fikambanana Bongolava Maitso coordonne le suivi écologique, le reboisement et le développement communautaire.",
    image: "/img/bio3.webp",
  },
];

const stats = [
  { value: "60 589", label: "hectares protégés" },
  { value: "7", label: "communes rurales" },
  { value: "54", label: "fokontany riverains" },
  { value: "8", label: "espèces de lémuriens" },
];

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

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

  const featured = PROJECTS.slice(0, 2);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
      />

      <Hero />

      {/* 1. Découvrir : image carrée à gauche, titre manuscrit et études à droite */}
      <section id="decouvrir" className="relative scroll-mt-6 overflow-hidden bg-white py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="swoosh pointer-events-none absolute top-[-120px] left-[34%] h-[900px] w-[1100px] -scale-x-100 opacity-90"
        />
        <div className="container-x relative grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-10">
          <div>
            <Link
              href="/cfb/"
              aria-label="Découvrir le corridor forestier Bongolava"
              className="group block rounded-[26px]"
            >
              <div className="relative aspect-[1/1] overflow-hidden rounded-[26px] bg-mist">
                <Image
                  src="/img/2.webp"
                  alt="Paysage forestier du corridor Bongolava"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[620ms] group-hover:scale-[1.03]"
                />
              </div>
            </Link>
            <p className="mt-6 font-display text-[19px] font-medium tracking-[-0.01em]">
              Découvrir le corridor forestier Bongolava avec nous
            </p>
            <Link href="/cfb/" className="link-under mt-1">
              Explorer le corridor <ArrowRight />
            </Link>
          </div>

          <div>
            <h2 className="font-display text-[38px] font-medium leading-[1.06] tracking-[-0.025em] text-balance sm:text-[52px] lg:text-[54px]">
              <span className="block font-script text-[1.06em] font-normal leading-[0.95] tracking-[0.005em] text-forest">
                Découvrir
              </span>{" "}
              Bongolava avec nous
            </h2>
            <p className="mt-6 max-w-[540px] text-[15px] leading-relaxed text-muted">
              60 589 hectares de forêt sèche décidue, à cheval entre Mampikony
              et Port-Bergé. Une aire protégée gérée avec les communautés
              riveraines, entre suivi scientifique et développement local.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {featured.map((project, i) => (
                <div key={project.slug} className={i === 1 ? "sm:mt-8" : undefined}>
                  <article className="group/link relative">
                    <div className="relative aspect-[5/4] overflow-hidden rounded-[18px] bg-mist">
                      <Image
                        src={project.image}
                        alt={project.shortTitle}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 30vw"
                        className="object-cover transition-transform duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:scale-[1.04]"
                      />
                    </div>
                    <p className="mt-4 font-script text-[17px] leading-none tracking-[0.04em] text-muted">
                      {project.category}
                    </p>
                    <h3 className="mt-2 font-display text-[17px] font-medium leading-[1.2] tracking-[-0.01em] text-balance">
                      <Link
                        href={project.href}
                        className="after:absolute after:inset-0 after:rounded-[18px] hover:text-forest"
                      >
                        {project.shortTitle}
                      </Link>
                    </h3>
                    <p className="link-under mt-3">
                      Lire l&apos;étude <ArrowRight />
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Ce que nous faisons : carrousel de cartes */}
      <WhatWeDo items={actions} />

      {/* 3. Bande verte : résultats mesurables */}
      <section id="resultats" className="scroll-mt-6 bg-canopy py-20 text-on-dark sm:py-24">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 className="font-display text-[36px] font-medium leading-[1.08] tracking-[-0.02em] text-white sm:text-[44px]">
              <span className="block">De l&apos;engagement</span>
              <span className="block">à des résultats</span>
              <span className="block">mesurables</span>
            </h2>
            <p className="max-w-[420px] text-[14px] leading-relaxed text-on-dark-muted lg:justify-self-end">
              Quelques chiffres clés de notre gestion de l&apos;aire protégée
              et de notre travail avec les communautés riveraines.
            </p>
          </div>
          <div className="mt-12">
            <ImpactPanels items={results} />
          </div>
        </div>
      </section>

      {/* 4. Mission : grande déclaration, statistiques et chronologie */}
      <section className="border-t border-line-dark bg-canopy py-20 text-on-dark sm:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 className="font-display text-[38px] font-medium leading-[1.08] tracking-[-0.02em] text-white sm:text-[48px]">
              <span className="block font-script text-[1.06em] font-normal leading-[0.92] tracking-[0.005em]">
                Nous protégeons
              </span>
              <span className="block font-script text-[1.06em] font-normal leading-[0.92] tracking-[0.005em]">
                la forêt
              </span>
              <span className="block font-script text-[1.06em] font-normal leading-[0.92] tracking-[0.005em]">
                et sa faune
              </span>
              <span className="block">avec les communautés de la région Sofia.</span>
            </h2>
            <Link href="/cfb/" className="link-under link-under-dark mt-8">
              En savoir plus sur notre mission <ArrowRight />
            </Link>
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line-dark pt-10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-[34px] font-medium leading-none tracking-[-0.02em] text-white">
                    <span className="tabular-nums">{stat.value}</span>
                  </dd>
                  <dd className="mt-2 text-[13px] text-on-dark-muted">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ol className="divide-y divide-line-dark">
            {timeline.map((item) => (
              <li key={item.year} className="py-6 first:pt-0 last:pb-0">
                <div className="grid grid-cols-[88px_1fr] items-center gap-6 sm:grid-cols-[96px_1fr]">
                  <div className="relative aspect-square overflow-hidden rounded-[12px] bg-mist">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      loading="lazy"
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-script text-[19px] leading-none tracking-[0.04em] text-[#9fd8b8]">
                      {item.year}
                    </p>
                    <p className="mt-2 max-w-[300px] text-[15px] font-medium leading-snug text-white">
                      {item.title}
                    </p>
                    <p className="mt-1.5 max-w-[340px] text-[13px] leading-snug text-on-dark-muted">
                      {item.text}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Cta />
    </>
  );
}
