import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import SeasonChart from "./components/SeasonChart";
import Cta from "./components/Cta";
import { PROJECTS, TEAM_GALLERY, SITE_URL } from "./content";

export const metadata: Metadata = {
  title: "Bongolava Maitso — Aire Protégée du Corridor Forestier Bongolava",
  description:
    "Fikambanana Bongolava Maitso gère l'Aire Protégée du Corridor Forestier Bongolava (60 589 ha, région Sofia, Madagascar) : biodiversité, reboisement et développement des communautés locales.",
  alternates: { canonical: "/" },
};

const actions = [
  {
    number: "01",
    title: "Engagement communautaire",
    text: "Les populations locales sont au cœur de notre projet. Les communautés riveraines participent à la gestion et aux décisions.",
  },
  {
    number: "02",
    title: "Protection de la biodiversité",
    text: "Préserver la forêt sèche, les lémuriens, les tortues et les zones humides de l'aire protégée.",
  },
  {
    number: "03",
    title: "Innovation",
    text: "Outils technologiques modernes et cartes interactives pour appuyer le suivi et la décision.",
  },
  {
    number: "04",
    title: "Appui aux familles",
    text: "Soutien moral, social et matériel, actions solidaires et formation au vivre-ensemble.",
  },
];

const keyFacts = [
  {
    label: "Meilleure période",
    value: "Mai à octobre",
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </>
    ),
  },
  {
    label: "Superficie protégée",
    value: "60 589 hectares",
    icon: (
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
  {
    label: "Statut de protection",
    value: "Catégorie V · IUCN",
    icon: (
      <>
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </>
    ),
  },
];

const marqueeValues = [
  "Gestion durable",
  "Biodiversité",
  "Communautés locales",
  "Corridor forestier",
  "Région Sofia",
  "Reboisement",
  "Sensibilisation",
];

const services = [
  {
    title: "Gestion de l'aire protégée",
    text: "Mise en œuvre du plan de gestion, zonage et transferts de gestion avec les communautés.",
  },
  {
    title: "Suivi écologique & inventaires",
    text: "Suivi de la faune et de la flore, recensement des lémuriens, tortues et habitats forestiers.",
  },
  {
    title: "Reboisement & pépinière",
    text: "Production de jeunes plants et restauration des zones dégradées avec les riverains.",
  },
  {
    title: "Sensibilisation & appui local",
    text: "Animation communautaire, formation et appui aux activités économiques alternatives.",
  },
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
      />

      <Hero />

      {/* 1. Découvrir : texte à gauche, grande image à droite */}
      <section className="container-x mt-24 grid items-center gap-10 sm:mt-32 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.62fr)] lg:gap-16">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">Découvrir le corridor</p>
            <h2 className="display text-[clamp(2.8rem,1.6rem+4vw,5.2rem)] text-ink">
              Découvrir Bongolava avec nous
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-body">
            60 589 hectares de forêt sèche décidue, à cheval entre Mampikony et
            Port-Bergé. Découvrez une aire protégée gérée avec les communautés
            riveraines, entre suivi scientifique et développement local.
          </p>
          <Link
            href="/cfb"
            className="group inline-flex min-h-10 items-center gap-2 self-start text-[14px] font-semibold text-ink"
          >
            <span className="border-b border-ink/40 pb-0.5 transition-colors group-hover:border-ink">
              Explorer le corridor
            </span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="overflow-hidden rounded-[14px]">
          <Image
            src="/img/2.webp"
            alt="Paysage forestier du corridor Bongolava"
            width={1600}
            height={800}
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 62vw"
            className="aspect-[16/8] w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
          />
        </div>
      </section>

      {/* 2. Déclaration centrale qui se remplit au défilement */}
      <section className="container-x mt-28 max-w-[1100px] text-center sm:mt-40">
        <h2 className="sr-only">Notre promesse</h2>
        <p className="statement-fill display text-[clamp(2rem,1.3rem+2.6vw,3.6rem)] leading-[1.04]">
          Protéger la forêt, accompagner les communautés et transmettre un
          patrimoine vivant aux générations futures.
        </p>
      </section>

      {/* 3. Panneau pêche : pourquoi protéger Bongolava */}
      <section className="container-x mt-28 sm:mt-40">
        <div className="grid gap-8 rounded-[14px] bg-peach p-4 sm:p-6 md:grid-cols-[minmax(220px,300px)_1fr] lg:grid-cols-[minmax(240px,320px)_1fr_minmax(220px,300px)] lg:items-center lg:gap-14 lg:p-7">
          <div className="relative overflow-hidden rounded-[10px]">
            <Image
              src="/img/bio5.webp"
              alt="Forêt sèche du corridor forestier Bongolava"
              width={765}
              height={1100}
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 320px"
              className="aspect-[4/3] w-full object-cover md:aspect-[3/4]"
            />
            <span className="absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1 text-[12px] font-medium text-ink backdrop-blur">
              Aire protégée
            </span>
            <Link
              href="/cfb"
              className="btn btn-light absolute bottom-4 left-1/2 h-10 -translate-x-1/2 !px-4 text-[12px]"
            >
              Explorer
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="flex flex-col gap-5 md:py-6">
            <p className="eyebrow text-ink">Notre promesse</p>
            <h2 className="display max-w-md text-[clamp(2.6rem,1.6rem+3vw,4.6rem)] text-ink">
              Pourquoi protéger Bongolava ?
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-ink/85">
              Forêt sèche, lémuriens, tortues et zones humides : le corridor
              abrite un patrimoine unique. Sa gestion concilie conservation de
              la nature et développement des communautés riveraines.
            </p>
          </div>

          <dl className="grid gap-3 md:col-span-2 md:grid-cols-3 lg:col-span-1 lg:grid-cols-1">
            {keyFacts.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-[auto_1fr] items-center gap-x-4 rounded-[10px] bg-white/60 p-4"
              >
                <dt className="contents">
                  <span className="row-span-2 inline-flex size-10 items-center justify-center rounded-full bg-white text-ink">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {fact.icon}
                    </svg>
                  </span>
                  <span className="text-[12px] text-body">{fact.label}</span>
                </dt>
                <dd className="col-start-2 text-[15px] font-semibold text-ink">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4. Nos actions, numérotées */}
      <section className="container-x mt-24 grid gap-12 sm:mt-32 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)]">
        <div className="flex flex-col gap-6 lg:sticky lg:top-12 lg:self-start">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">Notre engagement</p>
            <h2 className="h2-display display text-ink">
              Sur le terrain, toute l&apos;année
            </h2>
          </div>
          <p className="max-w-sm text-[14px] leading-relaxed text-body">
            Nous agissons dans une démarche durable et transparente, avec les
            habitants et les partenaires du territoire.
          </p>
          <Link href="/gestion" className="btn btn-outline self-start">
            Notre gestion
          </Link>
        </div>

        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {actions.map((action) => (
            <article key={action.number} className="reveal border-t border-line-strong pt-5">
              <span className="font-display text-[15px] font-semibold text-sun">
                {action.number}
              </span>
              <h3 className="mt-3 font-sans text-[19px] font-semibold tracking-[-0.01em] text-ink">
                {action.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-body">
                {action.text}
              </p>
            </article>
          ))}
          <div className="sm:col-span-2">
            <ul className="grid gap-x-10 gap-y-4 rounded-[14px] bg-white/70 p-6 sm:grid-cols-2">
              {services.map((service) => (
                <li key={service.title} className="flex gap-3">
                  <span className="mt-1.5 size-2 shrink-0 rounded-full bg-sun" aria-hidden="true" />
                  <div>
                    <p className="text-[15px] font-semibold text-ink">{service.title}</p>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-body">
                      {service.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Projets clés */}
      <section className="container-x mt-32 sm:mt-44">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">Projets clés</p>
            <h2 className="h2-display display text-ink">
              Des études au service de la conservation
            </h2>
          </div>
          <Link href="/news" className="btn btn-outline self-start md:self-auto">
            Tous les projets
          </Link>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <article key={project.slug} className="reveal flex flex-col">
              <Link
                href={project.href}
                className="group relative block overflow-hidden rounded-[14px]"
              >
                <Image
                  src={project.image}
                  alt={project.shortTitle}
                  width={765}
                  height={574}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1 text-[12px] font-medium text-ink backdrop-blur">
                  {project.category}
                </span>
              </Link>
              <div className="flex flex-1 flex-col pt-4">
                <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
                  Projet · {project.year}
                </p>
                <h3 className="mt-2 font-sans text-[19px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                  <Link href={project.href} className="hover:text-forest">
                    {project.shortTitle}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-body">
                  {project.excerpt}
                </p>
                <Link
                  href={project.href}
                  className="group mt-4 inline-flex items-center gap-2 self-start text-[13px] font-semibold text-ink"
                >
                  <span className="border-b border-ink/40 pb-0.5 transition-colors group-hover:border-ink">
                    Lire l&apos;étude
                  </span>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Le corridor en saisons */}
      <section className="container-x mt-28 sm:mt-36">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">Le corridor en saisons</p>
            <h2 className="h2-display display text-ink">
              Trois secteurs, deux saisons
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-body">
            Du nord de Port-Bergé aux lacs du corridor, découvrez les secteurs
            suivis par l&apos;équipe et les meilleures périodes pour les
            visiter.
          </p>
        </div>
        <div className="reveal mt-10">
          <SeasonChart />
        </div>
      </section>

      {/* 7. Galerie */}
      <section className="container-x mt-28 sm:mt-36">
        <Gallery
          title="Nos équipes en action"
          subtitle="Sur le terrain, au plus près des communautés et de la forêt."
          items={TEAM_GALLERY}
        />
      </section>

      {/* Bandeau de valeurs */}
      <div className="mt-24 overflow-hidden border-y border-line bg-paper py-4 sm:mt-32" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {marqueeValues.map((value) => (
                <span
                  key={`${copy}-${value}`}
                  className="flex items-center gap-6 px-6 font-display text-sm font-bold uppercase tracking-[0.08em] text-ink"
                >
                  {value}
                  <span className="size-1.5 rounded-full bg-sun" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Cta />
    </>
  );
}
