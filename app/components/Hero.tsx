import Image from "next/image";
import Link from "next/link";
import Header from "./Header";

const anchors = [
  { number: "01", label: "Découvrir", href: "#decouvrir" },
  { number: "02", label: "Nos actions", href: "#actions" },
  { number: "03", label: "Résultats", href: "#resultats" },
];

export default function Hero() {
  return (
    <section className="relative isolate flex h-[max(680px,min(100svh,940px))] flex-col overflow-hidden bg-canopy text-white">
      {/* Photo plein cadre */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="/img/1.webp"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="animate-ken-burns object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-scrim via-scrim/55 to-scrim/25" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_10%_100%,rgb(4_20_14/0.65),transparent_70%)]" />
      </div>

      <Header />

      <div className="container-x relative z-10 mt-auto flex flex-col gap-10 pb-10 pt-16 sm:pb-14">
        <div className="max-w-4xl">
          <p className="eyebrow eyebrow-dark">Aire protégée du corridor forestier</p>
          <h1 className="display mt-5 text-[clamp(3rem,1.8rem+4.6vw,5.4rem)] leading-[0.95] text-white">
            Enracinons l&apos;avenir,
            <br />
            cultivons le{" "}
            <span className="script text-[1.15em] text-leaf">changement</span>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-on-dark/85 sm:text-base">
            60 589 hectares de forêt sèche à Madagascar, gérés avec les
            communautés riveraines de la région Sofia. Protéger la biodiversité,
            accompagner les familles, transmettre un patrimoine vivant.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/cfb" className="btn btn-light h-12 px-7">
              Découvrir le corridor
            </Link>
            <Link href="/contact" className="btn btn-glass h-12 px-7">
              Soutenir l&apos;association
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-white/15 pt-6">
          <nav aria-label="Sections de la page" className="flex flex-wrap gap-x-8 gap-y-3">
            {anchors.map((a) => (
              <a
                key={a.number}
                href={a.href}
                className="group inline-flex items-baseline gap-2 text-[13px] text-on-dark/85 transition-colors hover:text-white"
              >
                <span className="font-display text-[12px] font-semibold text-leaf">
                  {a.number}
                </span>
                <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-white/60">
                  {a.label}
                </span>
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/cfb" aria-label="Découvrir le corridor" className="btn-circle">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
            <Link href="/news" aria-label="Voir nos études" className="btn-circle">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
