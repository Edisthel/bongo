import Image from "next/image";
import Header from "./Header";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  imageAlt?: string;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "",
}: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[560px] flex-col overflow-hidden bg-canopy text-white sm:min-h-[640px]">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="animate-ken-burns object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-scrim via-scrim/60 to-scrim/25" />
      </div>

      <Header />

      <div className="container-x relative z-10 flex flex-1 flex-col justify-end pb-12 pt-16 sm:pb-16">
        <p className="eyebrow eyebrow-dark">{eyebrow}</p>
        <h1 className="display mt-4 max-w-5xl text-[clamp(2.4rem,1.4rem+4.4vw,4.75rem)] leading-[0.95] text-white">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-on-dark/85 sm:text-base">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
