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
    title: "Engagement communautaire",
    text: "Les populations locales sont au cœur de notre projet. Les communautés riveraines participent à la gestion et aux décisions.",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
  {
    title: "Protection de la biodiversité",
    text: "Chaque action vise la préservation de notre patrimoine naturel : forêt sèche, lémuriens, tortues et zones humides.",
    icon: (
      <>
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </>
    ),
  },
  {
    title: "Innovation",
    text: "Nous intégrons des outils technologiques modernes, dont des cartes interactives, pour appuyer le suivi et la décision.",
    icon: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />,
  },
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

const marcqeeValues = [
  "Gestion durable",
  "Biodiversité",
  "Communautés locales",
  "Corridor forestier",
  "Région Sofia",
  "Reboisement",
  "Sensibilisation",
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

      {/* Bandeau de valeurs */}
      <div
        className="overflow-hidden border-y border-line bg-sand py-3.5"
        aria-hidden="true"
      >
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {marcqeeValues.map((value) => (
                <span
                  key={`${copy}-${value}`}
                  className="flex items-center gap-6 px-6 font-display text-sm font-semibold uppercase tracking-[0.18em] text-ink-2"
                >
                  {value}
                  <span className="h-1.5 w-1.5 rounded-full bg-sun" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* À propos */}
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="reveal relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-lg border border-line bg-sand shadow-card">
              <Image
                src="/img/abou-11.webp"
                alt="Paysage de l'Aire Protégée du Corridor Forestier Bongolava"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-2 rounded-lg border border-line bg-white px-5 py-3 shadow-card md:right-4">
              <p className="font-display text-2xl font-semibold text-ink">60 589 ha</p>
              <p className="text-xs text-faint">Catégorie V · IUCN</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="eyebrow eyebrow-dark">Qui sommes-nous</p>
            <h2 className="display mt-4 text-[clamp(2rem,4.5vw,3.3rem)] text-ink">
              Une aire protégée, un paysage harmonieux à préserver
            </h2>
            <div className="prose-article mt-5">
              <p>
                L&apos;Aire Protégée du Corridor Forestier Bongolava se trouve dans la
                partie Nord-Ouest de Madagascar. Elle s&apos;étend sur deux districts,
                Mampikony et Port-Bergé, à cheval sur sept communes rurales et
                54 fokontany. Elle couvre 60 589 ha et abrite une forêt sèche décidue
                dont le couvert atteint 15 mètres.
              </p>
              <p>
                Suivant l&apos;arrêté N° 262/MAPMFOR du 02 février 1961, la forêt de
                Marosely est devenue « Forêt classée de Marosely ». En 2015, le décret
                N° 760-2005 a classé définitivement l&apos;aire protégée dans la
                catégorie V de l&apos;IUCN : « Paysage Harmonieux Protégé ».
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/cfb" className="btn btn-primary">
                Découvrir le corridor
              </Link>
              <Link href="/gestion" className="btn btn-light">
                Notre gestion
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Actions */}
      <section className="bg-sand py-16 md:py-24">
        <div className="container-x">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow eyebrow-dark">Nos actions</p>
              <h2 className="display mt-3 max-w-xl text-[clamp(2rem,4.5vw,3.2rem)] text-ink">
                Agir pour la nature et pour les communautés
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-body">
              Nous agissons dans une démarche durable et transparente, avec les
              habitants et les partenaires du territoire.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {actions.map((action, index) => (
              <article key={action.title} className="card card-hover reveal p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-success-soft text-forest">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {action.icon}
                    </svg>
                  </span>
                  <span className="font-display text-sm font-semibold text-faint">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-ink">
                  {action.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body">{action.text}</p>
              </article>
            ))}
          </div>

          <div className="card mt-6 grid gap-6 p-7 md:grid-cols-12 md:p-9">
            <div className="md:col-span-4">
              <p className="eyebrow eyebrow-dark">Nos services</p>
              <h3 className="display mt-3 text-2xl text-ink md:text-3xl">
                Sur le terrain, toute l&apos;année
              </h3>
              <Link
                href="/gestion"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-dark"
              >
                Voir la gestion du corridor
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 md:col-span-8">
              {services.map((service) => (
                <li key={service.title} className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sun" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-ink">{service.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-body">{service.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Saisons / destinations */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow eyebrow-dark">Le corridor en saisons</p>
              <h2 className="display mt-3 max-w-xl text-[clamp(2rem,4.5vw,3.2rem)] text-ink">
                Trois secteurs, deux saisons
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-body">
              Du nord de Port-Bergé aux lacs du corridor, découvrez les secteurs
              suivis par l&apos;équipe et les meilleures périodes pour les visiter.
            </p>
          </div>
          <div className="reveal mt-10">
            <SeasonChart />
          </div>
        </div>
      </section>

      {/* Projets */}
      <section className="bg-sand py-16 md:py-24">
        <div className="container-x">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow eyebrow-dark">Nos projets clés</p>
              <h2 className="display mt-3 max-w-xl text-[clamp(2rem,4.5vw,3.2rem)] text-ink">
                Des études au service de la conservation
              </h2>
            </div>
            <Link href="/news" className="btn btn-light shrink-0">
              Tous les projets
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PROJECTS.map((project) => (
              <article key={project.slug} className="card card-hover reveal flex flex-col overflow-hidden">
                <Link href={project.href} className="block" tabIndex={-1} aria-hidden="true">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink">
                      {project.category}
                    </span>
                  </div>
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-faint">
                    Projet · {project.year}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-ink">
                    <Link href={project.href} className="hover:text-forest">
                      {project.shortTitle}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-body">
                    {project.excerpt}
                  </p>
                  <Link
                    href={project.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-dark"
                  >
                    Lire l&apos;étude
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Galerie */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <Gallery
            title="Nos équipes en action"
            subtitle="Sur le terrain, au plus près des communautés et de la forêt."
            items={TEAM_GALLERY}
          />
        </div>
      </section>

      <Cta />
    </>
  );
}
