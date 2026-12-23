import Image from "next/image";
import Link from "next/link";

const stats = [
  { value: "60 589", unit: "ha", label: "Aire protégée gérée" },
  { value: "7", unit: "", label: "Communes rurales" },
  { value: "54", unit: "", label: "Fokontany riverains" },
  { value: "8", unit: "", label: "Espèces de lémuriens" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-scrim text-white">
      {/* Photo de fond */}
      <Image
        src="/img/1.webp"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-scrim via-scrim/75 to-scrim/30" />

      <div className="container-x relative z-10 flex min-h-[calc(100svh-4.5rem)] flex-col justify-end pb-8 pt-14 md:pb-12">
        <div className="animate-fade-in">
          <p className="eyebrow">Aire protégée · Région Sofia · Madagascar</p>

          <div className="relative mt-6">
            <h1 className="display text-[clamp(3.4rem,12vw,9.2rem)] leading-[0.86] text-white">
              <span className="sr-only">
                Association Fikambanana Bongolava Maitso
              </span>
              <span aria-hidden="true" className="block">
                Bongolava
              </span>
              <span aria-hidden="true" className="block text-peach">
                Maitso
              </span>
            </h1>

            {/* La forêt traverse le titre */}
            <div className="pointer-events-none absolute -right-2 bottom-0 hidden h-[116%] w-[32%] overflow-hidden rounded-t-[999px] border border-white/25 shadow-lift lg:block xl:right-0">
              <Image
                src="/img/abou-11.webp"
                alt="Forêt sèche décidue du corridor forestier Bongolava"
                fill
                sizes="(min-width: 1024px) 32vw, 0px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-scrim/70 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-scrim/60 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-peach backdrop-blur">
                Corridor Bongolava
              </span>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-lg font-medium text-peach md:text-xl">
                Enracinons l&apos;avenir, cultivons le changement.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 md:text-base">
                Nous protégeons le corridor forestier Bongolava et soutenons les
                communautés riveraines : suivi de la biodiversité, reboisement,
                sensibilisation et gestion participative de l&apos;aire protégée.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Link href="/cfb" className="btn btn-sun">
                Découvrir le corridor
              </Link>
              <Link href="/news" className="btn btn-glass">
                Nos projets
              </Link>
            </div>
          </div>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="order-2 text-xs font-medium uppercase tracking-[0.14em] text-white/55">
                {stat.label}
              </dt>
              <dd className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
                {stat.value}
                {stat.unit && (
                  <span className="ml-1 text-lg font-medium text-peach">{stat.unit}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
