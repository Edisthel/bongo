import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import Gallery from "../components/Gallery";
import Cta from "../components/Cta";
import { FAUNA_GALLERY } from "../content";

export const metadata: Metadata = {
  title: "Le Corridor Forestier Bongolava",
  description:
    "Découvrez l'Aire Protégée du Corridor Forestier Bongolava : 60 589 ha de forêt sèche dans la région Sofia, sa biodiversité, son patrimoine et ses règles de gestion.",
  alternates: { canonical: "/cfb/" },
};

const activities = [
  {
    title: "Soutien aux familles",
    desc: "Accompagnement moral, social et matériel des familles en difficulté.",
  },
  {
    title: "Actions communautaires",
    desc: "Organisation d'actions collectives pour renforcer la solidarité locale.",
  },
  {
    title: "Formation et sensibilisation",
    desc: "Ateliers, conférences et formations sur les valeurs et le vivre-ensemble.",
  },
];

const heritage = [
  {
    title: "Biodiversité locale",
    desc: "Protection des espèces endémiques, des forêts et des écosystèmes fragiles de notre région.",
  },
  {
    title: "Patrimoine culturel",
    desc: "Valorisation des traditions, de la langue et des savoir-faire transmis de génération en génération.",
  },
  {
    title: "Patrimoine historique",
    desc: "Préservation des lieux de mémoire, des sites historiques et des symboles de notre identité.",
  },
];

const rules = [
  "Respect mutuel entre tous les membres et bénéficiaires.",
  "Transparence dans la gestion des actions et des ressources.",
  "Interdiction de toute forme de discrimination ou de violence.",
];

const operating = [
  "Réunions régulières pour planifier et évaluer les actions.",
  "Sorties de terrain pour sensibilisation et accompagnement.",
  "Formations internes pour renforcer les compétences des membres.",
];

const keyFacts = [
  { label: "Superficie", value: "60 589 ha" },
  { label: "Latitudes", value: "15°25' – 16°10' Sud" },
  { label: "Longitudes", value: "47°15' – 47°39' Est" },
  { label: "Altitude", value: "38 – 320 m" },
  { label: "Catégorie IUCN", value: "V · Paysage Harmonieux Protégé" },
  { label: "Statut définitif", value: "Décret N° 760-2005 (2015)" },
];

export default function CfbPage() {
  return (
    <>
      <PageHero
        eyebrow="Aire protégée · Région Sofia"
        title="Corridor Forestier Bongolava"
        description="60 589 hectares de forêt sèche décidue, à cheval entre les districts de Mampikony et de Port-Bergé. Un paysage harmonieux protégé, géré avec les communautés."
        image="/img/3.webp"
        imageAlt="Paysage forestier du corridor Bongolava"
      />

      <section className="bg-canopy py-16 text-on-dark sm:py-20">
        <div className="container-x">
          <p className="eyebrow eyebrow-dark">Le corridor en bref</p>
          <h2 className="mt-4 font-display text-[32px] font-medium leading-[1.06] tracking-[-0.025em] text-white sm:text-[44px]">
            <span className="font-script text-[1.06em] font-normal leading-[0.95] tracking-[0.005em] text-[#9fd8b8]">
              Un paysage
            </span>{" "}
            protégé
          </h2>
          <dl className="reveal mt-10 grid gap-x-8 gap-y-8 border-t border-line-dark pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {keyFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-on-dark-muted">
                  {fact.label}
                </dt>
                <dd className="mt-2 font-display text-[22px] font-medium leading-[1.15] tracking-[-0.01em] text-white">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <p className="eyebrow">Présentation</p>
          <h2 className="mt-4 max-w-3xl font-display text-[34px] font-medium leading-[1.06] tracking-[-0.025em] text-ink sm:text-[46px]">
            <span className="font-script text-[1.06em] font-normal leading-[0.95] tracking-[0.005em] text-forest">
              Une biodiversité
            </span>{" "}
            et un patrimoine à transmettre
          </h2>

          <div className="reveal mt-10 grid gap-5 md:grid-cols-3">
            {heritage.map((item, i) => (
              <article key={item.title} className="card card-hover p-7">
                <span className="font-display text-sm font-semibold text-forest">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body">{item.desc}</p>
              </article>
            ))}
          </div>

          <div className="reveal mt-6 grid gap-5 md:grid-cols-3">
            {activities.map((item) => (
              <article key={item.title} className="card card-hover p-6">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="card reveal p-7 md:p-9">
            <p className="eyebrow">Cadre de travail</p>
            <h2 className="mt-3 font-display text-[28px] font-medium leading-[1.05] tracking-[-0.025em] text-ink md:text-[34px]">
              Règles de fonctionnement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-body">
              Le fonctionnement du « Fikambanana » repose sur des règles claires
              et des activités régulières au service de la communauté.
            </p>
            <ul className="mt-5 space-y-3">
              {rules.map((rule) => (
                <li key={rule} className="flex gap-3 text-sm text-ink-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                  {rule}
                </li>
              ))}
            </ul>
          </div>
          <div className="card reveal p-7 md:p-9">
            <p className="eyebrow">Sur le terrain</p>
            <h2 className="mt-3 font-display text-[28px] font-medium leading-[1.05] tracking-[-0.025em] text-ink md:text-[34px]">
              Activités principales
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-body">
              Les membres de l&apos;association se retrouvent régulièrement pour
              planifier, agir et transmettre.
            </p>
            <ul className="mt-5 space-y-3">
              {operating.map((act) => (
                <li key={act} className="flex gap-3 text-sm text-ink-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                  {act}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <Gallery
            title="Faune et paysages du corridor"
            subtitle="Quelques images de la faune et des milieux naturels de l'aire protégée."
            items={FAUNA_GALLERY}
          />
        </div>
      </section>

      <Cta />
    </>
  );
}
