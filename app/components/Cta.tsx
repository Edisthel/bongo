import Image from "next/image";
import Link from "next/link";

export default function Cta() {
  return (
    <section className="container-x mt-24 sm:mt-32">
      <div className="relative isolate overflow-hidden rounded-[14px] bg-forest-dark px-6 py-14 text-white sm:px-12 sm:py-16 md:py-20">
        <Image
          src="/img/fond.webp"
          alt=""
          aria-hidden="true"
          fill
          loading="lazy"
          sizes="100vw"
          className="-z-10 object-cover opacity-20"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-dark via-forest-dark/85 to-forest-dark/40" />
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-peach">Agir avec nous</p>
            <h2 className="display mt-4 text-[clamp(2.2rem,1.4rem+2.6vw,3.6rem)] text-white">
              Ensemble, faisons grandir le Bongolava Maitso
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/75">
              Chaque action, du soutien financier à la collaboration sur le
              terrain, est essentielle pour la gestion durable de l&apos;aire
              protégée et le développement des communautés riveraines.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/contact" className="btn btn-sun">
              Nous écrire
            </Link>
            <Link href="/news" className="btn btn-glass">
              Voir nos projets
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
