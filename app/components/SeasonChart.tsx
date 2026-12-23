import Image from "next/image";
import Link from "next/link";

const MONTHS = [
  "Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin",
  "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc.",
];

type Status = "ideal" | "possible" | "pluies";

const STATUS_LABEL: Record<Status, string> = {
  ideal: "Idéal",
  possible: "Possible",
  pluies: "Saison des pluies",
};

const ROWS: { zone: string; note: string; statuses: Status[] }[] = [
  {
    zone: "Corridor Nord",
    note: "Port-Bergé · Forêt de Marosely",
    statuses: [
      "pluies", "pluies", "pluies", "possible", "ideal", "ideal",
      "ideal", "ideal", "ideal", "ideal", "possible", "pluies",
    ],
  },
  {
    zone: "Lacs & zones humides",
    note: "Inventaires « Biara »",
    statuses: [
      "possible", "possible", "possible", "possible", "ideal", "ideal",
      "ideal", "ideal", "ideal", "ideal", "possible", "possible",
    ],
  },
  {
    zone: "Secteur de Mampikony",
    note: "Pépinière & reboisement",
    statuses: [
      "ideal", "ideal", "ideal", "possible", "possible", "possible",
      "possible", "possible", "possible", "possible", "possible", "ideal",
    ],
  },
];

const CELL: Record<Status, string> = {
  ideal: "bg-forest text-white",
  possible: "bg-peach text-ink",
  pluies: "bg-sand text-faint",
};

const ZONES = [
  {
    name: "Port-Bergé",
    tag: "Corridor nord",
    season: "Mai – octobre",
    desc: "Le secteur nord du corridor, avec la forêt classée de Marosely et les villages riverains.",
    image: "/img/bio3.webp",
  },
  {
    name: "Lacs du corridor",
    tag: "Zones humides",
    season: "Juin – octobre",
    desc: "Dix lacs suivis par l'équipe FBM, habitat de la tortue Erymnochelys madagascariensis.",
    image: "/img/bio2.webp",
  },
  {
    name: "Mampikony",
    tag: "Pépinière",
    season: "Novembre – avril",
    desc: "La saison des pluies est la période des plantations et des actions de reforestation.",
    image: "/img/bio5.webp",
  },
];

export default function SeasonChart() {
  return (
    <div>
      <div className="grid gap-5 md:grid-cols-3">
        {ZONES.map((zone) => (
          <article key={zone.name} className="card card-hover overflow-hidden">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={zone.image}
                alt={`${zone.name} — ${zone.tag}`}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink">
                {zone.tag}
              </span>
            </div>
            <div className="p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-xl font-semibold text-ink">{zone.name}</h3>
                <span className="whitespace-nowrap text-xs font-semibold text-sun">
                  {zone.season}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-body">{zone.desc}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="card mt-6 overflow-hidden p-5 md:p-7">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h3 className="font-display text-xl font-semibold text-ink">
              Le corridor par saison
            </h3>
            <p className="mt-1 text-sm text-body">
              Saison sèche de mai à octobre, saison des pluies de novembre à avril.
            </p>
          </div>
          <ul className="flex flex-wrap gap-3 text-xs text-body" aria-label="Légende">
            {(Object.keys(STATUS_LABEL) as Status[]).map((s) => (
              <li key={s} className="flex items-center gap-1.5">
                <span className={`h-3 w-3 rounded-sm ${CELL[s].split(" ")[0]}`} aria-hidden="true" />
                {STATUS_LABEL[s]}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-y-1.5 text-sm">
            <caption className="sr-only">
              Meilleures périodes pour les activités de terrain dans le corridor forestier Bongolava
            </caption>
            <thead>
              <tr>
                <th scope="col" className="w-48 text-left text-xs font-semibold uppercase tracking-[0.12em] text-faint">
                  Zone
                </th>
                {MONTHS.map((m) => (
                  <th key={m} scope="col" className="pb-1 text-center text-[0.68rem] font-semibold uppercase tracking-wide text-faint">
                    {m}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.zone}>
                  <th scope="row" className="pr-3 text-left align-middle">
                    <span className="block font-semibold text-ink">{row.zone}</span>
                    <span className="block text-xs font-normal text-faint">{row.note}</span>
                  </th>
                  {row.statuses.map((status, i) => (
                    <td key={i} className="px-0.5">
                      <span
                        title={`${MONTHS[i]} : ${STATUS_LABEL[status]}`}
                        className={`grid h-8 place-items-center rounded-md text-[0.62rem] font-semibold uppercase tracking-wide ${CELL[status]}`}
                      >
                        <span className="sr-only">{STATUS_LABEL[status]}</span>
                        <span aria-hidden="true" className="hidden xl:inline">
                          {status === "ideal" ? "Idéal" : status === "possible" ? "Possible" : "Pluies"}
                        </span>
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-faint">
          En saison des pluies, certains accès du corridor sont difficiles.{" "}
          <Link href="/contact" className="font-semibold text-forest underline underline-offset-2 hover:text-forest-dark">
            Contactez-nous
          </Link>{" "}
          pour préparer une visite ou une mission.
        </p>
      </div>
    </div>
  );
}
