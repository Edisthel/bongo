"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type PanelItem = {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  href: string;
  linkLabel?: string;
  stat?: string;
  statLabel?: string;
};

type ExpandPanelsProps = {
  items: PanelItem[];
  variant?: "cards" | "panels";
  label?: string;
};

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

/** Panneaux extensibles : une carte active sur mobile, une bande de panneaux qui s'étendent sur desktop. */
export default function ExpandPanels({ items, variant = "cards", label }: ExpandPanelsProps) {
  const [active, setActive] = useState(0);
  const current = items[active] ?? items[0];
  const dark = variant === "panels";

  return (
    <div>
      {/* Mobile : une seule carte, avec les boutons numérotés */}
      <div className="md:hidden">
        <article
          key={current.id}
          className={`animate-fade-in relative isolate flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[26px] p-6 text-white ${
            dark ? "bg-canopy" : "bg-canopy"
          }`}
        >
          <Image
            src={current.image}
            alt={current.title}
            fill
            loading="lazy"
            sizes="100vw"
            className="-z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-scrim via-scrim/50 to-scrim/10" />
          <div className="flex items-center justify-between gap-4">
            <span className="font-display text-[13px] font-semibold text-leaf">
              {current.number}
            </span>
            {current.stat && (
              <span className="font-display text-2xl font-semibold text-white">
                {current.stat}
              </span>
            )}
          </div>
          <h3 className="mt-3 font-display text-[26px] font-medium leading-[1.05] text-white">
            {current.title}
          </h3>
          <p className="mt-3 text-[14px] leading-relaxed text-on-dark/85">
            {current.description}
          </p>
          <Link
            href={current.href}
            className="mt-5 inline-flex items-center gap-2 self-start text-[13px] font-medium text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
          >
            {current.linkLabel ?? "En savoir plus"}
            <Arrow />
          </Link>
        </article>
        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label={label}>
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`size-10 rounded-full border text-[12px] font-medium transition-colors ${
                i === active
                  ? "border-canopy bg-canopy text-white"
                  : dark
                    ? "border-white/25 text-white hover:bg-white/15"
                    : "border-line-strong text-ink hover:bg-mist-2"
              }`}
            >
              {item.number}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop : bande de panneaux extensibles */}
      <div className="hidden gap-2 md:flex" role="tablist" aria-label={label}>
        {items.map((item, i) => {
          const isActive = i === active;
          return (
            <article
              key={item.id}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`relative isolate min-h-[540px] min-w-0 overflow-hidden rounded-[26px] bg-canopy text-white transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive ? "grow-[4]" : "grow"
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 60vw, 50vw"
                className={`-z-10 object-cover transition-transform duration-700 ${
                  isActive ? "scale-100" : "scale-105"
                }`}
              />
              <div
                className={`absolute inset-0 -z-10 transition-colors duration-500 ${
                  isActive
                    ? "bg-gradient-to-t from-scrim via-scrim/55 to-scrim/15"
                    : "bg-scrim/65"
                }`}
              />

              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${item.number} — ${item.title}`}
                onClick={() => setActive(i)}
                className="absolute inset-0 z-10 cursor-pointer"
              />
              <div className="pointer-events-none relative flex h-full min-h-[540px] w-full flex-col justify-between p-6 text-left">
                <span className="flex items-center justify-between gap-3">
                  <span className="font-display text-[13px] font-semibold text-leaf">
                    {item.number}
                  </span>
                  {item.stat && (
                    <span
                      className={`font-display text-[clamp(2rem,2.4vw,3rem)] font-medium leading-none text-white transition-opacity duration-500 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {item.stat}
                    </span>
                  )}
                </span>

                <span className="block">
                  <span
                    className={`block font-display font-medium leading-[1.05] text-white transition-all duration-500 ${
                      isActive
                        ? "whitespace-normal text-[clamp(1.7rem,2.2vw,2.4rem)]"
                        : "text-[clamp(1.4rem,1.6vw,1.9rem)]"
                    }`}
                  >
                    {item.title}
                  </span>
                  {item.statLabel && isActive && (
                    <span className="mt-1 block text-[13px] text-on-dark/80">
                      {item.statLabel}
                    </span>
                  )}
                  {isActive && (
                    <span className="mt-4 block max-w-md text-[14px] leading-relaxed text-on-dark/85">
                      {item.description}
                    </span>
                  )}
                  {isActive && (
                    <Link
                      href={item.href}
                      className="pointer-events-auto relative z-20 mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
                    >
                      {item.linkLabel ?? "En savoir plus"}
                      <Arrow />
                    </Link>
                  )}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
