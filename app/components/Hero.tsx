"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import Header from "./Header";

type Part = { t: string; script?: boolean };

type Slide = {
  image: string;
  ariaTitle: string;
  lines: Part[][];
  description: string;
  cta: string;
  href: string;
};

const slides: Slide[] = [
  {
    image: "/img/1.webp",
    ariaTitle: "Enracinons l'avenir, cultivons le changement",
    lines: [
      [{ t: "Enracinons" }],
      [{ t: "l'avenir, cultivons" }],
      [{ t: "le " }, { t: "changement", script: true }],
    ],
    description:
      "60 589 hectares de forêt sèche gérés avec les communautés riveraines de la région Sofia, à Madagascar.",
    cta: "Découvrir le corridor",
    href: "/cfb",
  },
  {
    image: "/img/2.webp",
    ariaTitle: "Protéger la forêt sèche et sa faune",
    lines: [
      [{ t: "Protéger" }],
      [{ t: "la forêt sèche" }],
      [{ t: "et sa " }, { t: "faune", script: true }],
    ],
    description:
      "Huit espèces de lémuriens, la tortue « Biara » et des zones humides suivies avec les équipes du corridor forestier Bongolava.",
    cta: "Voir nos études",
    href: "/news",
  },
  {
    image: "/img/haz3.webp",
    ariaTitle: "Agir avec les communautés du corridor",
    lines: [
      [{ t: "Agir avec" }],
      [{ t: "les " }, { t: "communautés", script: true }],
      [{ t: "du corridor" }],
    ],
    description:
      "Soutien financier, partenariat ou mission de terrain : chaque geste compte pour le corridor et ses communautés.",
    cta: "Nous soutenir",
    href: "/contact",
  },
];

function ArrowLeft() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

/** Hero du template conservation : photo plein cadre, titre 3 lignes, diapositives numérotées. */
export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((step: number) => {
    setIndex((i) => (i + step + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, index]);

  const slide = slides[index];

  return (
    <section
      aria-roledescription="carrousel"
      aria-label="À la une"
      className="relative isolate h-[max(680px,min(100svh,940px))] overflow-hidden bg-canopy text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Photos des diapositives */}
      {slides.map((s, i) => (
        <div
          key={s.image}
          className={`absolute inset-0 -z-10 transition-opacity duration-[620ms] ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={i !== index}
        >
          <Image
            src={s.image}
            alt={i === index ? s.ariaTitle : ""}
            fill
            priority={i === 0}
            sizes="100vw"
            className="animate-ken-burns object-cover object-center"
          />
        </div>
      ))}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(4_20_14/0.62)_0%,rgb(4_20_14/0.3)_42%,transparent_70%),linear-gradient(180deg,rgb(4_20_14/0.45)_0%,transparent_22%,transparent_70%,rgb(4_20_14/0.5)_100%)]"
      />

      <Header />

      <div className="container-x relative flex h-full flex-col justify-end pb-10 pt-40 sm:pb-14">
        <div className="max-w-[640px] flex-1 content-center pt-10" aria-live="off">
          <div key={index} className="animate-fade-in">
            <h1 className="font-display text-[46px] font-medium leading-[0.98] tracking-[-0.035em] text-white sm:text-[72px] lg:text-[90px]">
              {slide.lines.map((line, li) => (
                <span key={li} className="block">
                  {line.map((part, pi) =>
                    part.script ? (
                      <span
                        key={pi}
                        className="font-script text-[1.08em] font-normal leading-[0.8] tracking-[0.005em]"
                      >
                        {part.t}
                      </span>
                    ) : (
                      <span key={pi}>{part.t}</span>
                    ),
                  )}
                </span>
              ))}
            </h1>
            <p className="mt-5 max-w-[400px] text-[15px] leading-[1.55] text-white/90">
              {slide.description}
            </p>
            <Link href={slide.href} className="group/btn btn btn-light mt-8 h-11 w-full px-5 text-sm sm:w-auto">
              <span>{slide.cta}</span>
              <span className="transition-transform duration-300 group-hover/btn:translate-x-1">
                <ArrowRight />
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3 sm:gap-6" role="tablist" aria-label="Choisir une diapositive">
            {slides.map((s, i) => (
              <button
                key={s.image}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`0${i + 1} : ${s.ariaTitle}`}
                onClick={() => setIndex(i)}
                className="relative grid size-12 place-items-center rounded-full text-[14px] font-medium tabular-nums text-white/85 transition-colors hover:text-white"
              >
                {i === index && (
                  <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden="true">
                    <circle cx="24" cy="24" r="20" fill="none" stroke="rgb(255 255 255 / 0.3)" strokeWidth="1.2" />
                    <circle
                      key={index}
                      cx="24"
                      cy="24"
                      r="20"
                      fill="none"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeDasharray="126"
                      className="animate-ring"
                      style={{ animationPlayState: paused ? "paused" : "running" }}
                    />
                  </svg>
                )}
                0{i + 1}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Diapositive précédente"
              onClick={() => go(-1)}
              className="grid size-11 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              aria-label="Diapositive suivante"
              onClick={() => go(1)}
              className="grid size-11 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
