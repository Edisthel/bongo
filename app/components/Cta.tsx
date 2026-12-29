import Image from "next/image";
import Link from "next/link";

export default function Cta() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-x">
        <div className="relative isolate overflow-hidden rounded-[34px] bg-canopy px-6 py-14 text-white sm:px-14 sm:py-20">
          <Image
            src="/img/fond.webp"
            alt=""
            aria-hidden="true"
            fill
            loading="lazy"
            sizes="100vw"
            className="-z-10 object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(4_20_14/0.82)_0%,rgb(4_20_14/0.5)_55%,rgb(4_20_14/0.15)_100%)]"
          />
          <div className="max-w-[520px]">
            <h2 className="font-display text-[38px] font-medium leading-[1.04] tracking-[-0.025em] text-white sm:text-[54px]">
              Ensemble, faisons grandir{" "}
              <span className="font-script text-[1.08em] font-normal tracking-[0.005em] text-[#bfe8cf]">
                Bongolava Maitso
              </span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/90">
              Chaque action, du soutien financier à la collaboration sur le
              terrain, est essentielle pour la gestion durable de l&apos;aire
              protégée et le développement des communautés riveraines.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="group/btn btn btn-light h-11 px-5 text-sm">
                <span>Nous écrire</span>
                <span className="transition-transform duration-300 group-hover/btn:translate-x-1">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
              <Link href="/news" className="btn btn-outline-light h-11 px-5 text-sm">
                Voir nos projets
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
