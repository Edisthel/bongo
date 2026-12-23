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

      <section className="py-14 md:py-20">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {keyFacts.map((fact) => (
              <div key={fact.label} className="card reveal p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">
                  {fact.label}
                </p>
                <p className="mt-2 font-display text-xl font-semibold text-ink">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand py-14 md:py-20">
        <div className="container-x">
          <p className="eyebrow eyebrow-dark">Présentation</p>
          <h2 className="display mt-3 max-w-2xl text-[clamp(2rem,4.5vw,3rem)] text-ink">
            Une biodiversité et un patrimoine à transmettre
          </h2>

          <div className="reveal mt-10 grid gap-5 md:grid-cols-3">
            {heritage.map((item, i) => (
              <article key={item.title} className="card card-hover p-7">
                <span className="font-display text-sm font-semibold text-sun">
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
              <article key={item.title} className="rounded-lg border border-line bg-white p-6">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="card reveal p-7 md:p-9">
            <p className="eyebrow eyebrow-dark">Cadre de travail</p>
            <h2 className="display mt-3 text-2xl text-ink md:text-3xl">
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
            <p className="eyebrow eyebrow-dark">Sur le terrain</p>
            <h2 className="display mt-3 text-2xl text-ink md:text-3xl">
              Activités principales
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-body">
              Les membres de l&apos;association se retrouvent régulièrement pour
              planifier, agir et transmettre.
            </p>
            <ul className="mt-5 space-y-3">
              {operating.map((act) => (
                <li key={act} className="flex gap-3 text-sm text-ink-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sun" aria-hidden="true" />
                  {act}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-sand py-14 md:py-20">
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
