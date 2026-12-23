import type { Metadata } from "next";
import Article from "../../components/Article";

export const metadata: Metadata = {
  title: "Protection des fragments forestiers avec les communautés",
  description:
    "Stratégie de protection des fragments de forêts dans l'aire protégée du Corridor Forestier Bongolava : recensement des occupants et pépinière communautaire, avec l'appui de la Fondation Rufford.",
  alternates: { canonical: "/news/protection/" },
};

export default function ProtectionPage() {
  return (
    <Article
      eyebrow="Projet · Forêt · 2020"
      title="Protection strategy for forest fragments in the protected area Corridor Forestier Bongolava in collaboration with the community"
      image="/img/bio3.webp"
      imageAlt="Fragment forestier du corridor Bongolava"
    >
      <h2 className="font-display text-2xl font-semibold text-ink">Résumé</h2>
      <p className="mt-4">
        Fikambanana Bongolava Maitso (FBM) est une association locale à but non
        lucratif œuvrant sur la gestion des ressources naturelles et le
        développement des paysans locaux. Elle est également gestionnaire de
        l&apos;Aire Protégée (AP) du corridor forestier Bongolava. Appuyée par la
        Fondation Rufford en 2020, elle a mené un travail intitulé « Stratégie de
        protection des fragments de forêts au sein de l&apos;AP corridor
        forestier Bongolava en collaboration avec la communauté ».
      </p>
      <p>
        Pour ce travail, FBM a fixé deux objectifs : gérer efficacement les
        occupants dans l&apos;AP et contribuer à leur approvisionnement durable en
        bois. Pour parvenir au premier objectif, FBM a dû identifier, recenser et
        enregistrer avec un cahier des charges tous les occupants dans cette AP.
        Le deuxième objectif conduit FBM à mettre en place un centre pépinière
        pour la production de jeunes plants répondant aux besoins de la
        communauté.
      </p>
      <p>
        Après sept mois d&apos;intervention, 685 occupants ont été recensés dans
        la partie Nord de l&apos;AP corridor forestier Bongolava. Environ 9 003
        jeunes plants ont été disponibles, dont 6 873 plants mis en terre.
      </p>

      <h2 className="mt-10 font-display text-2xl font-semibold text-ink">Abstract</h2>
      <p className="mt-4">
        Fikambanana Bongolava Maitso (FBM) is a local non-profit association
        working on the management of natural resources and the development of
        local farmers. She is the manager of the Protected Area (PA) of the
        Corridor Forestier Bongolava. Supported by the Rufford Foundation in 2020,
        she carried out a work entitled &ldquo;protection strategy for forest
        fragments in the PA Corridor Forestier Bongolava in collaboration with
        the community&rdquo;.
      </p>
      <p>
        For this work, FBM has two objectives: to manage effectively the occupants
        in the PA and to contribute to their sustainable wood supply. To achieve
        the first objective, FBM had to identify, list and register with
        specifications all the occupants in this PA. The second objective leads
        FBM to set up a nursery center for the production of seedlings to meet the
        needs of the community.
      </p>
      <p>
        After seven months of intervention, 685 occupants have been identified in
        the northern part of the Bongolava Forest Corridor PA. About 9 003
        seedlings were available and 6 873 seedlings were planted.
      </p>
      <p className="text-sm italic text-faint">
        Keywords: occupant, reforestation, protected area corridor forest
        Bongolava.
      </p>
    </Article>
  );
}
