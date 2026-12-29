"use client";

import Image from "next/image";
import { useState } from "react";

export type ImpactItem = {
  id: string;
  number: string;
  title: string;
  stat: string;
  unit: string;
  description: string;
  image: string;
};

/** Panneaux extensibles « résultats mesurables » du template conservation. */
export default function ImpactPanels({ items }: { items: ImpactItem[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex h-[640px] flex-col gap-3 lg:h-[560px] lg:flex-row">
      {items.map((item, i) => {
        const isActive = i === active;
        return (
          <div
            key={item.id}
            className={`relative min-h-0 min-w-0 overflow-hidden rounded-[26px] transition-[flex-grow] duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isActive ? "grow-[6]" : "grow"
            }`}
            style={{ flexBasis: 0 }}
          >
            <Image
              src={item.image}
              alt=""
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 60vw, 100vw"
              className={`object-cover transition-[filter,transform] duration-[620ms] ${
                isActive ? "scale-100" : "scale-110 brightness-[0.55] saturate-[0.8]"
              }`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,rgb(4_20_14/0.35)_0%,transparent_35%,rgb(4_20_14/0.7)_100%)]"
            />
            <button
              type="button"
              aria-expanded={isActive}
              aria-label={`${item.number} : ${item.title}`}
              onClick={() => setActive(i)}
              className="absolute inset-0 z-10 flex items-start p-5 text-left sm:p-6"
            >
              <span className="font-script text-[24px] text-white">{item.number}</span>
            </button>
            <div
              className={`pointer-events-none absolute inset-0 flex flex-col justify-between p-5 transition-opacity duration-300 sm:p-8 ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <p className="mx-auto mt-10 max-w-[420px] text-center font-script text-[40px] leading-[0.95] text-white sm:mt-24 sm:text-[60px]">
                {item.title}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <p className="font-display text-[30px] font-medium leading-[1.02] text-white sm:text-[38px]">
                  {item.stat}
                  <span className="block text-[0.82em]">{item.unit}</span>
                </p>
                <p className="max-w-[260px] text-[13px] leading-snug text-white/85">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
