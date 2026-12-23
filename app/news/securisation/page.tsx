import type { Metadata } from "next";
import Article from "../../components/Article";

export const metadata: Metadata = {
  title: "Sécurisation des populations de lémuriens",
  description:
    "Inventaire des lémuriens du Corridor Forestier Bongolava, formation des équipes FBM et installation de pare-feu avec les communautés pour réduire les feux de forêt.",
  alternates: { canonical: "/news/securisation/" },
};

export default function SecurisationPage() {
  return (
    <Article
      eyebrow="Projet · Faune · 2021"
      title="Sécurisation des populations de lémuriens dans l'aire protégée du Corridor Forestier Bongolava"
      image="/img/haz3.webp"
      imageAlt="Lémurien du corridor forestier Bongolava"
    >
      <h2 className="font-display text-2xl font-semibold text-ink">
        Problème de conservation
      </h2>
      <p className="mt-4">
        Le Corridor Forestier Bongolava est une aire protégée située dans les deux
        districts de Mampikony et de Port-Bergé, région Sofia, dans la partie
        Nord-Ouest de Madagascar. Elle présente une richesse faunique et
        floristique importante : elle abrite huit espèces de lémuriens. Cependant,
        ces espèces se heurtent à de sérieux problèmes de perte d&apos;habitat.
        Les feux et le défrichement en sont les causes majeures.
      </p>

      <h2 className="mt-10 font-display text-2xl font-semibold text-ink">
        Activités du projet
      </h2>
      <p className="mt-4">
        Ce projet se focalise sur l&apos;inventaire des espèces de lémuriens
        présentes dans l&apos;aire protégée Corridor Forestier Bongolava à travers
        des transects, sur la formation de l&apos;équipe de Fikambanana Bongolava
        Maitso au suivi des espèces identifiées et sur l&apos;installation de
        pare-feu en collaboration avec les communautés autour des fragments de
        forêt où les espèces ont été recensées.
      </p>

      <h2 className="mt-10 font-display text-2xl font-semibold text-ink">
        Résultats attendus
      </h2>
      <p className="mt-4">
        À la fin de ce projet, l&apos;abondance et la répartition des espèces de
        lémuriens de Bongolava seront connues suivant les fragments de forêt
        existants. L&apos;équipe FBM acquerra les connaissances nécessaires pour
        poursuivre la conservation de ces espèces. La surface de forêt brûlée sera
        aussi réduite grâce aux pare-feu installés.
      </p>
    </Article>
  );
}
