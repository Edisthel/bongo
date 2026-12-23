import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[62svh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow eyebrow-dark">Erreur 404</p>
      <h1 className="display mt-4 text-[clamp(3rem,10vw,6rem)] text-ink">
        Sentier introuvable
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-body md:text-base">
        La page que vous cherchez n&apos;existe pas ou a été déplacée. Revenez
        sur le sentier principal pour continuer la visite.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Retour à l&apos;accueil
        </Link>
        <Link href="/news" className="btn btn-light">
          Voir nos projets
        </Link>
      </div>
    </section>
  );
}
