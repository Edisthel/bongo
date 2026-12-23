import Image from "next/image";
import Link from "next/link";

export default function Cta() {
  return (
    <section className="container-x py-16 sm:py-20">
      <div className="relative isolate overflow-hidden rounded-[34px] bg-canopy px-6 py-14 text-white sm:px-12 sm:py-16 md:py-20">
        <Image
          src="/img/fond.webp"
          alt=""
          aria-hidden="true"
          fill
          loading="lazy"
          sizes="100vw"
          className="-z-10 object-cover opacity-20"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-canopy via-canopy/85 to-canopy/35" />
        <p className="eyebrow eyebrow-dark">Agir avec nous</p>
        <div className="mt-5 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="display text-[clamp(2.1rem,1.4rem+2.6vw,3.5rem)] text-white">
              Faisons grandir le{" "}
              <span className="script text-[1.1em] text-leaf">Bongolava Maitso</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-on-dark/80">
              Soutien financier, partenariat, mission de terrain ou simple
              question : chaque geste compte pour le corridor et ses
              communautés.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/contact" className="btn btn-light">
              Nous écrire
            </Link>
            <Link href="/news" className="btn btn-outline-light">
              Voir nos études
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
