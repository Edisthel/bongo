import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import ProjectFinder from "../components/ProjectFinder";
import Cta from "../components/Cta";
import { PROJECTS } from "../content";

export const metadata: Metadata = {
  title: "Projets & actualités",
  description:
    "Les projets de recherche et de conservation de Fikambanana Bongolava Maitso : tortue Erymnochelys madagascariensis, protection des fragments forestiers, sécurisation des lémuriens.",
  alternates: { canonical: "/news/" },
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Recherche & conservation"
        title="Nos projets"
        description="Inventaires faunistiques, protection des fragments forestiers, sécurisation des lémuriens : trois projets menés sur le terrain avec les communautés et nos partenaires."
        image="/img/bio6.webp"
        imageAlt="Sous-bois du corridor forestier Bongolava"
      />

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <p className="eyebrow">Explorer</p>
          <h2 className="mt-4 max-w-3xl font-display text-[34px] font-medium leading-[1.06] tracking-[-0.025em] text-ink sm:text-[46px]">
            <span className="font-script text-[1.06em] font-normal leading-[0.95] tracking-[0.005em] text-forest">
              Trouver
            </span>{" "}
            un projet
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-body">
            Filtrez par thème ou recherchez par mot-clé pour accéder aux études
            et aux résultats de chaque projet.
          </p>
          <div className="mt-8">
            <ProjectFinder projects={PROJECTS} />
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
