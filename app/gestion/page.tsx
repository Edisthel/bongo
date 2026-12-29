import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "../components/PageHero";
import Cta from "../components/Cta";

export const metadata: Metadata = {
  title: "Gestion du corridor forestier",
  description:
    "Gestion durable du corridor forestier Bongolava : enjeux, menaces, principes de gestion, rôle des communautés, équipe et partenaires de Fikambanana Bongolava Maitso.",
  alternates: { canonical: "/gestion/" },
};

const sections = [
  {
    title: "Gestion d'un corridor forestier",
    intro:
      "Un corridor forestier est un ensemble continu de forêts et de milieux naturels qui relient des noyaux d'habitat importants pour la faune et la flore. Il permet la circulation des espèces, le maintien des flux génétiques et la préservation de processus écologiques essentiels comme le cycle de l'eau, la protection des sols et la régulation du climat local.",
    outro:
      "À Madagascar, certains corridors relient les derniers vestiges de forêts humides de l'Est et constituent la source de nombreuses rivières qui alimentent les populations en eau et en services écosystémiques.",
  },
  {
    title: "Pourquoi gérer ce corridor ?",
    intro:
      "La gestion d'un corridor forestier vise à préserver ses fonctions écologiques tout en répondant aux besoins des populations locales.",
    items: [
      "Maintenir la biodiversité et limiter la perte d'espèces due à la fragmentation des habitats.",
      "Protéger les services écosystémiques : eau d'irrigation, fertilité des sols, régulation du microclimat, protection contre l'érosion.",
      "Conserver un couvert forestier continu pour réduire les effets de bordure et préserver le patrimoine génétique des espèces.",
      "Contribuer à l'atténuation et à l'adaptation aux changements climatiques grâce au rôle de stockage de carbone des forêts.",
    ],
  },
  {
    title: "Pressions et menaces",
    intro:
      "Malgré son importance écologique et sociale, le corridor est soumis à de fortes pressions liées aux activités humaines.",
    items: [
      "Défrichements agricoles, cultures sur brûlis et extension des surfaces de production.",
      "Exploitation illégale du bois, bois énergie et parfois activités minières dans ou à proximité du corridor.",
      "Pauvreté, enclavement et absence d'alternatives économiques durables pour les communautés riveraines.",
      "Fragmentation progressive du massif forestier en îlots isolés, ce qui diminue la qualité des habitats et favorise les espèces envahissantes.",
    ],
  },
  {
    title: "Principes de gestion durable",
    intro:
      "Une gestion durable du corridor repose sur une organisation du territoire et des usages qui concilie conservation et développement local.",
    items: [
      "Définir un statut clair du corridor (par exemple aire protégée) et mettre en place un zonage interne avec des règles d'usage adaptées à chaque zone.",
      "Maintenir une largeur suffisante et la continuité du couvert forestier pour garantir des habitats d'intérieur favorables à la faune sensible.",
      "Élaborer et appliquer un plan d'aménagement et de gestion participatif, impliquant les communautés et les autorités locales.",
      "Encadrer les activités autorisées (agriculture, collecte, exploitation forestière) et interdire les usages destructeurs dans les zones sensibles.",
    ],
  },
  {
    title: "Rôle des communautés et actions",
    intro:
      "L'implication active des communautés de base est essentielle pour garantir la pérennité du corridor forestier.",
    items: [
      "Mettre en place des transferts de gestion communautaire avec des conventions précisant droits, obligations et mécanismes de contrôle.",
      "Promouvoir des pratiques agricoles durables et des cultures de rente permettant d'améliorer les revenus sans dégrader la forêt.",
      "Restaurer les zones dégradées par le reboisement, l'agroforesterie et la protection des berges des rivières et des sources.",
      "Développer des mécanismes financiers innovants, comme les paiements pour services environnementaux, pour soutenir les activités de conservation.",
    ],
  },
];

const team = [
  {
    name: "Rasoanaivo Tahina",
    role: "Coordinateur de corridor",
    organization: "Projet Corridor Forestier",
    photoUrl: "/img/1.webp",
    description:
      "Supervise la mise en œuvre du plan de gestion, la coordination avec les partenaires et le suivi des indicateurs de conservation.",
  },
  {
    name: "Rabenandrasana Lova",
    role: "Responsable suivi écologique",
    organization: "Unité de conservation",
    photoUrl: "/img/2.webp",
    description:
      "Assure le suivi de la biodiversité, la collecte des données de terrain et l'analyse des pressions sur les habitats.",
  },
  {
    name: "Raharinirina Fara",
    role: "Spécialiste développement communautaire",
    organization: "ONG partenaire",
    photoUrl: "/img/3.webp",
    description:
      "Accompagne les communautés riveraines dans la mise en place d'activités durables et de transferts de gestion.",
  },
  {
    name: "Andrianina Tojo",
    role: "Chargé de restauration forestière",
    organization: "Projet Corridor Forestier",
    photoUrl: "/img/bio1.webp",
    description:
      "Pilote les actions de reboisement, d'agroforesterie et de restauration des zones dégradées dans le corridor.",
  },
];

const partners = [
  {
    name: "Fikambanana Vondrona 1",
    desc: "Partenaire local sur les actions communautaires et la mobilisation de terrain.",
    type: "Association locale",
  },
  {
    name: "ONG Fanantenana",
    desc: "Soutien logistique et technique pour les projets sociaux d'envergure.",
    type: "ONG",
  },
  {
    name: "Entreprise Soa Group",
    desc: "Contribution financière et matérielle pour les campagnes solidaires.",
    type: "Partenaire privé",
  },
];

export default function GestionPage() {
  return (
    <>
      <PageHero
        eyebrow="Gestion & partenaires"
        title="Gérer un corridor forestier, concilier conservation et développement"
        description="Enjeux, menaces, principes de gestion durable et rôle des communautés : comment Fikambanana Bongolava Maitso gère l'aire protégée au quotidien."
        image="/img/2.webp"
        imageAlt="Forêt du corridor Bongolava"
      />

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="eyebrow">Le corridor</p>
              <h2 className="mt-4 font-display text-[32px] font-medium leading-[1.05] tracking-[-0.025em] text-ink sm:text-[38px]">
                <span className="block font-script text-[1.1em] font-normal leading-[0.92] tracking-[0.005em] text-forest">
                  Comprendre
                </span>
                la gestion
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-body">
                Un corridor forestier relie des habitats essentiels. Sa gestion
                demande des règles claires, un suivi scientifique et une forte
                implication des communautés riveraines.
              </p>
              <nav aria-label="Sommaire de la page" className="mt-6">
                <ol className="space-y-2 border-l border-line pl-4 text-sm">
                  {sections.map((s, i) => (
                    <li key={s.title}>
                      <a
                        href={`#section-${i + 1}`}
                        className="text-ink-2 transition-colors hover:text-forest"
                      >
                        <span className="mr-2 font-display font-semibold text-forest">
                          0{i + 1}
                        </span>
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[26px] border border-line bg-sand">
              <Image
                src="/img/bio5.webp"
                alt="Vue de la forêt sèche du corridor forestier Bongolava"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>

            {sections.map((section, i) => (
              <article
                key={section.title}
                id={`section-${i + 1}`}
                className="card reveal scroll-mt-24 p-7 md:p-9"
              >
                <span className="font-display text-sm font-semibold text-forest">
                  0{i + 1}
                </span>
                <h2 className="mt-2 font-display text-[26px] font-medium leading-[1.08] tracking-[-0.02em] text-ink md:text-[32px]">
                  {section.title}
                </h2>
                <div className="prose-article mt-4">
                  <p>{section.intro}</p>
                  {section.items && (
                    <ul className="mt-2 space-y-2.5">
                      {section.items.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-2">
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.outro && <p className="mt-4">{section.outro}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <p className="eyebrow">Équipe</p>
          <h2 className="mt-4 max-w-3xl font-display text-[34px] font-medium leading-[1.06] tracking-[-0.025em] text-ink sm:text-[46px]">
            <span className="font-script text-[1.06em] font-normal leading-[0.95] tracking-[0.005em] text-forest">
              Équipe
            </span>{" "}
            de gestion du corridor
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-body">
            Une équipe pluridisciplinaire travaille au quotidien pour concilier
            conservation du corridor forestier et développement local durable.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <article key={member.name} className="card card-hover reveal flex flex-col p-6">
                <div className="relative h-20 w-20 overflow-hidden rounded-full border border-line bg-sand">
                  <Image
                    src={member.photoUrl}
                    alt={`Portrait de ${member.name}`}
                    fill
                    loading="lazy"
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-forest">{member.role}</p>
                <p className="text-xs text-faint">{member.organization}</p>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  {member.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <p className="eyebrow">Partenaires</p>
          <h2 className="mt-4 max-w-3xl font-display text-[34px] font-medium leading-[1.06] tracking-[-0.025em] text-ink sm:text-[46px]">
            <span className="font-script text-[1.06em] font-normal leading-[0.95] tracking-[0.005em] text-forest">
              Nos
            </span>{" "}
            partenaires
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-body">
            Ces partenaires accompagnent et renforcent nos actions majeures,
            permettant d&apos;élargir notre impact sur le terrain.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {partners.map((partner) => (
              <article key={partner.name} className="card card-hover reveal p-7">
                <span className="grid h-12 w-12 place-items-center rounded-md bg-sand text-forest">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22v-7" />
                    <path d="M12 15c-4 0-6-2-6-6 4 0 6 2 6 6Z" />
                    <path d="M12 15c4 0 6-2 6-6-4 0-6 2-6 6Z" />
                    <path d="M12 15c-2.5 0-4.5-1-5.5-3.5" />
                  </svg>
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                  {partner.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                  {partner.type}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-body">
                  {partner.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
