"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type WhatWeDoItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
  linkLabel: string;
};

function Arrow({ dir = "right" }: { dir?: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dir === "right" ? (
        <>
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </>
      ) : (
        <>
          <path d="m12 19-7-7 7-7" />
          <path d="M19 12H5" />
        </>
      )}
    </svg>
  );
}

/** Carrousel « Ce que nous faisons » du template conservation : cartes centrées, titre manuscrit, carte active illustrée. */
export default function WhatWeDo({ items }: { items: WhatWeDoItem[] }) {
  const [active, setActive] = useState(0);

  const go = (step: number) => {
    setActive((i) => (i + step + items.length) % items.length);
  };

  return (
    <section
      id="actions"
      className="scroll-mt-6 overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,var(--color-mist)_100%)] pt-20 pb-20 sm:pt-24"
    >
      <div className="container-x">
        <div className="mx-auto max-w-md text-center">
          <h2 className="font-display text-[40px] font-medium tracking-[-0.02em] sm:text-[48px]">
            Ce que nous faisons
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Protéger la forêt et la faune en agissant sur les causes profondes
            de leur perte, avec les communautés du corridor.
          </p>
        </div>
      </div>

      <div
        className="relative mt-12 h-[300px] sm:h-[360px]"
        role="group"
        aria-roledescription="carrousel"
        aria-label="Ce que nous faisons"
      >
        <ul
          className="absolute top-0 left-1/2 flex gap-5 transition-transform duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] [--card:260px] sm:[--card:340px]"
          style={{
            transform: `translateX(calc(${active} * -1 * (var(--card) + 20px) - var(--card) / 2))`,
          }}
        >
          {items.map((item, i) => {
            const isActive = i === active;
            return (
              <li key={item.id} className="w-[var(--card)] shrink-0">
                <div
                  className={`relative h-[260px] overflow-hidden rounded-[26px] border transition-[box-shadow,transform,background-color] duration-300 sm:h-[340px] ${
                    isActive
                      ? "border-transparent bg-canopy shadow-lift"
                      : "border-line bg-white/80 shadow-card hover:bg-white"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    loading="lazy"
                    sizes="340px"
                    className={`object-cover transition-opacity duration-[620ms] ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-[linear-gradient(180deg,rgb(4_20_14/0.15),rgb(4_20_14/0.55))] transition-opacity duration-[620ms] ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  {isActive ? (
                    <Link
                      href={item.href}
                      className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white"
                    >
                      <span className="font-script text-[34px] leading-[1.02] sm:text-[40px]">
                        {item.title}
                      </span>
                      <span className="mt-4 max-w-[240px] text-[13px] leading-snug text-white/90">
                        {item.description}
                      </span>
                      <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium underline underline-offset-4">
                        {item.linkLabel} <Arrow />
                      </span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={`Afficher ${item.title}`}
                      className="absolute inset-0 flex items-center justify-center p-6 text-center"
                    >
                      <span className="font-script text-[32px] leading-[1.02] text-canopy sm:text-[38px]">
                        {item.title}
                      </span>
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="container-x mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[13px] font-medium tabular-nums text-muted">
          {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Domaine précédent"
            onClick={() => go(-1)}
            className="grid size-11 place-items-center rounded-full border border-line-strong text-ink transition-colors hover:bg-white"
          >
            <Arrow dir="left" />
          </button>
          <button
            type="button"
            aria-label="Domaine suivant"
            onClick={() => go(1)}
            className="grid size-11 place-items-center rounded-full border border-line-strong text-ink transition-colors hover:bg-white"
          >
            <Arrow />
          </button>
        </div>
        <Link href="/gestion/" className="link-under">
          En savoir plus sur nos actions <Arrow />
        </Link>
      </div>
    </section>
  );
}
