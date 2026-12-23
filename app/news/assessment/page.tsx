import type { Metadata } from "next";
import Article from "../../components/Article";

export const metadata: Metadata = {
  title: "Recensement de la tortue « Biara » (Erymnochelys madagascariensis)",
  description:
    "Inventaire de la population d'Erymnochelys madagascariensis dans dix lacs de l'aire protégée du Corridor Forestier Bongolava, avec l'appui de Global Wildlife Conservation.",
  alternates: { canonical: "/news/assessment/" },
};

export default function AssessmentPage() {
  return (
    <Article
      eyebrow="Projet · Biodiversité · 2020"
      title="Assessment of the population Erymnochelys madagascariensis in the lakes inside the protected area Corridor Forestier Bongolava"
      image="/img/bio2.webp"
      imageAlt="Zone humide et lac du corridor forestier Bongolava"
    >
      <h2 className="font-display text-2xl font-semibold text-ink">Abstract</h2>
      <p className="mt-4">
        The protected area (PA) of the Corridor Forestier Bongolava is located in
        the Northwestern part of Madagascar. The FBM team, the manager of this PA,
        supported by Global Wildlife Conservation, invested in inventory
        activities on <em>Erymnochelys madagascariensis</em>, known locally as
        &ldquo;BIARA&rdquo;.
      </p>
      <p>
        The objective is to justify its presence in this PA, and to see its
        distribution. In total, 10 lakes — namely Lake Andrakanala, Ankorefo,
        Ambatonankoay, Ambalamangaoko, Antsafa, Andranomadio, Ankolompana,
        Matsaborimena, Matsaborifaly and Maroakata — were the subject of these
        inventories. Among these lakes, <em>Erymnochelys madagascariensis</em> was
        present only in Ankolompana, Maroakata, Ankorefo and Matsaborifaly.
      </p>
      <p>
        However, the species is highly threatened due to consumption by the local
        community and disturbance of its habitat.
      </p>
    </Article>
  );
}
