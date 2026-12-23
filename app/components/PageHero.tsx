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
    <div className="px-3 pt-3 sm:px-4 sm:pt-4 lg:px-5 lg:pt-5">
      <section className="relative isolate flex min-h-[520px] flex-col overflow-hidden rounded-[14px] bg-forest-dark text-white sm:min-h-[600px]">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="animate-drift object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-scrim via-scrim/55 to-scrim/15" />
        </div>

        <Header />

        <div className="relative z-10 flex flex-1 flex-col justify-end px-5 pb-9 pt-16 sm:px-[6.5%] sm:pb-12">
          <p className="eyebrow text-peach">{eyebrow}</p>
          <h1 className="display mt-4 max-w-5xl text-[clamp(2.4rem,1.4rem+4.6vw,5.4rem)] leading-[0.95] text-white">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:text-base">
              {description}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
