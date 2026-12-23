import Link from "next/link";

export default function Cta() {
  return (
    <section className="bg-forest-dark text-white">
      <div className="container-x py-16 md:py-20">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow">Agir avec nous</p>
            <h2 className="display mt-4 max-w-2xl text-[clamp(2rem,4.5vw,3.4rem)] text-white">
              Ensemble, faisons grandir le Bongolava Maitso
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
              Chaque action, du soutien financier à la collaboration sur le terrain,
              est essentielle pour la gestion durable de l&apos;aire protégée et le
              développement des communautés riveraines.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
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
