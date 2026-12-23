import Image from "next/image";
import Link from "next/link";
import Header from "./Header";

const stats = [
  { value: "60 589 ha", label: "Aire protégée gérée" },
  { value: "7", label: "Communes rurales" },
  { value: "54", label: "Fokontany riverains" },
  { value: "8", label: "Espèces de lémuriens" },
];

export default function Hero() {
  return (
    <div className="px-3 pt-3 sm:px-4 sm:pt-4 lg:px-5 lg:pt-5">
      <section className="relative isolate flex h-[clamp(640px,calc(100svh-40px),900px)] flex-col overflow-hidden rounded-[14px] bg-forest-dark text-white">
        {/* Photo de fond, plein cadre */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image
            src="/img/1.webp"
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="100vw"
            className="animate-drift object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-scrim via-scrim/45 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_12%_100%,rgb(12_28_20/0.6),transparent_70%)]" />
        </div>

        <Header />

        {/* Le mot géant derrière la photo */}
        <h1 className="pointer-events-none absolute inset-x-0 top-[22%] z-0 select-none lg:top-[19%]">
          <span
            aria-hidden="true"
            className="display block pl-[5%] text-[clamp(3.3rem,13.4vw,13.4rem)] leading-[0.8] tracking-[-0.045em] text-white"
          >
            Bongolava
          </span>
          <span className="sr-only">
            Association Fikambanana Bongolava Maitso — Aire Protégée du
            Corridor Forestier Bongolava
          </span>
        </h1>

        {/* La forêt passe devant le titre */}
        <div className="pointer-events-none absolute bottom-0 right-[-6%] z-[2] h-[42%] w-[56%] sm:right-[-1%] sm:h-[60%] sm:w-[36%] lg:h-[64%] lg:w-[33%]">
          <div className="relative h-full w-full overflow-hidden rounded-t-[999px] shadow-[0_20px_30px_rgb(8_20_14/0.4)]">
            <Image
              src="/img/abou-11.webp"
              alt="Équipe de Bongolava Maitso dans la forêt du corridor"
              fill
              priority
              sizes="(min-width: 1024px) 31vw, (min-width: 640px) 36vw, 56vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="relative z-[3] mt-auto flex flex-col gap-7 px-5 pb-7 sm:px-[6.5%] sm:pb-10">
          <dl className="flex flex-wrap gap-x-8 gap-y-4 sm:gap-x-[clamp(1.5rem,4vw,3.75rem)]">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1.5">
                <dt className="order-2 text-[13px] text-white sm:text-[15px]">
                  {stat.label}
                </dt>
                <dd className="order-1 font-sans text-[clamp(1.6rem,1.3rem+1.8vw,3rem)] font-normal leading-none tracking-[-0.02em] text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex items-center gap-2">
              <Link href="/cfb" className="btn btn-light h-11 px-7">
                Découvrir le corridor
              </Link>
              <Link
                href="/news"
                aria-label="Voir nos projets"
                className="btn-circle"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </Link>
            </div>
            <p className="max-w-[360px] text-sm leading-relaxed text-white [text-shadow:0_1px_12px_rgb(8_20_14/0.6)] max-sm:hidden">
              Enracinons l&apos;avenir, cultivons le changement. Protection du
              corridor forestier et développement des communautés locales.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
