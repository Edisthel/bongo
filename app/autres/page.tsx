import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../components/PageHero";
import Gallery from "../components/Gallery";
import Cta from "../components/Cta";
import { TEAM_GALLERY } from "../content";

export const metadata: Metadata = {
  title: "Autres activités & témoignages",
  description:
    "Découvrez les activités sociales de Fikambanana Bongolava Maitso : soutien aux familles, actions communautaires, formation et sensibilisation, et les témoignages des communautés.",
  alternates: { canonical: "/autres/" },
};

const features = [
  {
    title: "Soutien aux familles",
    description:
      "Accompagnement moral, social et matériel des familles en difficulté.",
    tags: ["Moral", "Social", "Matériel"],
  },
  {
    title: "Actions communautaires",
    description:
      "Organisation d'actions collectives pour renforcer la solidarité locale.",
    tags: ["Organisation", "Mobilisation", "Planification"],
  },
  {
    title: "Formation et sensibilisation",
    description:
      "Ateliers, conférences et formations sur les valeurs et le vivre-ensemble.",
    tags: ["Ateliers", "Conférences", "Vivre-ensemble"],
  },
];

const testimonials = [
  {
    name: "Rasoa",
    role: "Membre de la communauté",
    quote:
      "Grâce aux actions du fikambanana, notre quartier a retrouvé une vraie cohésion et un esprit de solidarité.",
  },
  {
    name: "Norolala",
    role: "Membre de la communauté",
    quote:
      "Grâce aux actions du fikambanana, notre quartier a retrouvé une vraie cohésion et un esprit de solidarité.",
  },
  {
    name: "Jean",
    role: "Bénéficiaire d'un soutien",
    quote:
      "Dans un moment très difficile, ils ont été présents pour ma famille, autant moralement que matériellement.",
  },
  {
    name: "Soazaka",
    role: "Membre de la communauté",
    quote:
      "Grâce aux actions du fikambanana, notre quartier a retrouvé une vraie cohésion et un esprit de solidarité.",
  },
  {
    name: "Lalao",
    role: "Volontaire",
    quote:
      "Participer aux missions m'a permis de voir concrètement l'impact des actions sur la vie des plus fragiles.",
  },
  {
    name: "Karmen",
    role: "Membre de la communauté",
    quote:
      "Grâce aux actions du fikambanana, notre quartier a retrouvé une vraie cohésion et un esprit de solidarité.",
  },
];

export default function AutresPage() {
  return (
    <>
      <PageHero
        eyebrow="Au-delà du corridor"
        title="Nos autres activités"
        description="Soutien aux familles, solidarité communautaire, formation et sensibilisation : le Fikambanana agit aussi pour le vivre-ensemble."
        image="/img/about-5.webp"
        imageAlt="Communauté locale lors d'une activité de Bongolava Maitso"
      />
            <section className="py-16 sm:py-20">
        <div className="container-x">
          <p className="eyebrow">Nos activités</p>
          <h2 className="mt-4 max-w-3xl font-display text-[34px] font-medium leading-[1.06] tracking-[-0.025em] text-ink sm:text-[46px]">
            <span className="font-script text-[1.06em] font-normal leading-[0.95] tracking-[0.005em] text-forest">
              Des actions
            </span>{" "}
            au service des communautés
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-body">
            Découvrez les principales activités menées par notre fikambanana pour
            soutenir la communauté et porter nos valeurs sur le terrain.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {features.map((feature, index) => (
              <article key={feature.title} className="card card-hover reveal flex flex-col p-7">
                <span className="font-display text-sm font-semibold text-forest">
                  0{index + 1}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-body">
                  {feature.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                  {feature.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <p className="eyebrow">Témoignages</p>
          <h2 className="mt-4 max-w-3xl font-display text-[34px] font-medium leading-[1.06] tracking-[-0.025em] text-ink sm:text-[46px]">
            <span className="font-script text-[1.06em] font-normal leading-[0.95] tracking-[0.005em] text-forest">
              Paroles
            </span>{" "}
            des communautés
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-body">
            Quelques paroles fortes de celles et ceux qui ont directement vécu ou
            participé aux actions majeures de l&apos;association.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <figure key={`${item.name}-${index}`} className="card reveal flex flex-col p-7">
                <div className="flex gap-1" aria-label="Note : 5 étoiles sur 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} viewBox="0 0 24 24" width="15" height="15" fill="currentColor" className="text-forest" aria-hidden="true">
                      <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink-2">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-success-soft font-display text-sm font-semibold text-forest">
                    {item.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{item.name}</span>
                    <span className="block text-xs text-faint">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/news" className="btn btn-primary">
              Découvrir nos projets
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Rejoindre l&apos;équipe
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <Gallery
            title="Nos actions en images"
            subtitle="L'équipe de Bongolava Maitso et les communautés riveraines sur le terrain."
            items={TEAM_GALLERY}
          />
        </div>
      </section>

      <Cta />
    </>
  );
}
