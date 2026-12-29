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
    <section className="relative isolate flex min-h-[max(600px,min(90svh,760px))] flex-col overflow-hidden bg-canopy text-white">
      <div className="absolute inset-0 -z-10">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="animate-ken-burns object-cover object-center"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(4_20_14/0.62)_0%,rgb(4_20_14/0.3)_42%,transparent_70%),linear-gradient(180deg,rgb(4_20_14/0.45)_0%,transparent_22%,transparent_70%,rgb(4_20_14/0.5)_100%)]"
      />

      <Header />

      <div className="container-x relative flex flex-1 flex-col justify-end pb-10 pt-40 sm:pb-14">
        <div className="max-w-[760px]">
          <p className="eyebrow eyebrow-dark">{eyebrow}</p>
          <h1 className="mt-4 font-display text-[38px] font-medium leading-[0.98] tracking-[-0.035em] text-white sm:text-[68px] lg:text-[80px]">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-[520px] text-[15px] leading-[1.55] text-white/90">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
