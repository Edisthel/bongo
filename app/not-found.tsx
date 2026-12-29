import Link from "next/link";
import type { Metadata } from "next";
import Header from "./components/Header";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[max(620px,86svh)] flex-col overflow-hidden bg-canopy text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_15%_10%,var(--color-forest)_0%,var(--color-canopy)_45%,var(--color-canopy-2)_100%)]"
      />
      <Header />

      <div className="container-x flex flex-1 flex-col justify-end pb-14 pt-44 sm:pb-20">
        <p className="eyebrow eyebrow-dark">Erreur 404</p>
        <h1 className="mt-4 max-w-[900px] font-display text-[52px] font-medium leading-[0.98] tracking-[-0.035em] text-white sm:text-[80px] lg:text-[104px]">
          <span className="block font-script text-[0.92em] font-normal leading-[0.9] tracking-[0.005em] text-[#9fd8b8]">
            Sentier
          </span>
          introuvable
        </h1>
        <p className="mt-5 max-w-[480px] text-[15px] leading-relaxed text-white/90">
          La page que vous cherchez n&apos;existe pas ou a été déplacée. Revenez
          sur le sentier principal pour continuer la visite.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-light h-11 px-5 text-sm">
            Retour à l&apos;accueil
          </Link>
          <Link href="/news" className="btn btn-outline-light h-11 px-5 text-sm">
            Voir nos projets
          </Link>
        </div>
      </div>
    </section>
  );
}
