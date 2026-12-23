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

      <section className="mt-20 sm:mt-28">
        <div className="container-x">
          <p className="eyebrow eyebrow-dark">Explorer</p>
          <h2 className="display mt-3 max-w-2xl text-[clamp(2.4rem,1.5rem+2.8vw,4rem)] text-ink">
            Trouver un projet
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
