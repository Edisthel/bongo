"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { GalleryItem } from "../content";

export default function Gallery({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle?: string;
  items: GalleryItem[];
}) {
  const [selected, setSelected] = useState<number | null>(null);

  const close = useCallback(() => setSelected(null), []);

  useEffect(() => {
    if (selected === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") {
        setSelected((i) => (i === null ? i : (i + 1) % items.length));
      }
      if (e.key === "ArrowLeft") {
        setSelected((i) => (i === null ? i : (i - 1 + items.length) % items.length));
      }
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected, items.length, close]);

  const current = selected !== null ? items[selected] : null;

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow eyebrow-dark">Galerie</p>
          <h2 className="display mt-3 text-3xl text-ink md:text-4xl">{title}</h2>
        </div>
        {subtitle && <p className="max-w-md text-sm leading-relaxed text-body">{subtitle}</p>}
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {items.map((item, index) => (
          <li key={item.id} className="reveal">
            <button
              type="button"
              onClick={() => setSelected(index)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-md border border-line bg-sand"
              aria-label={`Agrandir l'image : ${item.alt}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-scrim/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={close}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={close}
              className="absolute -top-12 right-0 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30"
              aria-label="Fermer l'image agrandie"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-center text-sm text-white/75">{current.alt}</p>
          </div>
        </div>
      )}
    </div>
  );
}
