import Image from "next/image";
import Link from "next/link";
import PageHero from "./PageHero";

export default function Article({
  eyebrow,
  title,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: string;
  image: string;
  imageAlt: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} image={image} imageAlt={imageAlt} />

      <div className="container-x grid gap-10 mt-20 sm:mt-28 lg:grid-cols-12">
        <article className="prose-article lg:col-span-8">{children}</article>

        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-12">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] border border-line bg-sand">
              <Image
                src={image}
                alt={imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="card mt-5 p-6">
              <p className="eyebrow eyebrow-dark">Bongolava Maitso</p>
              <p className="mt-3 text-sm leading-relaxed text-body">
                Vous souhaitez en savoir plus sur ce projet, le soutenir ou
                collaborer avec l&apos;équipe ?
              </p>
              <Link href="/contact" className="btn btn-primary mt-5 w-full">
                Nous écrire
              </Link>
              <Link href="/news" className="btn btn-outline mt-3 w-full">
                Tous les projets
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
