"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project } from "../content";

export default function ProjectFinder({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState("Tous");

  const themes = useMemo(
    () => ["Tous", ...Array.from(new Set(projects.flatMap((p) => p.themes)))],
    [projects],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchTheme = theme === "Tous" || p.themes.includes(theme);
      const matchQuery =
        !q ||
        `${p.title} ${p.shortTitle} ${p.excerpt} ${p.category}`.toLowerCase().includes(q);
      return matchTheme && matchQuery;
    });
  }, [projects, query, theme]);

  return (
    <div>
      <div className="card p-5 md:p-6">
        <div className="grid gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <label
              htmlFor="recherche-projet"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-faint"
            >
              Rechercher un projet
            </label>
            <div className="mt-2 flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2.5">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="shrink-0 text-faint">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                id="recherche-projet"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Lémuriens, reboisement, tortue…"
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-faint"
              />
            </div>
          </div>
          <div className="md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">
              Thème
            </p>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Filtrer par thème">
              {themes.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTheme(t)}
                  aria-pressed={theme === t}
                  className={`chip ${theme === t ? "chip-active" : "hover:border-line-strong hover:bg-sand"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-6 text-sm text-faint" aria-live="polite">
        {filtered.length} projet{filtered.length > 1 ? "s" : ""}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article key={project.slug} className="card card-hover reveal flex flex-col overflow-hidden">
              <Link href={project.href} className="block">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.shortTitle}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink">
                    {project.category}
                  </span>
                </div>
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-faint">
                  Projet · {project.year}
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold leading-snug text-ink">
                  <Link href={project.href} className="hover:text-forest">
                    {project.shortTitle}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-body">
                  {project.excerpt}
                </p>
                <Link
                  href={project.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-dark"
                  aria-label={`Lire l'étude : ${project.shortTitle}`}
                >
                  Lire l&apos;étude
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-lg border border-dashed border-line-strong bg-white p-10 text-center">
          <p className="font-display text-lg font-semibold text-ink">Aucun projet trouvé</p>
          <p className="mt-1 text-sm text-body">
            Essayez un autre mot-clé ou choisissez le thème « Tous ».
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTheme("Tous");
            }}
            className="btn btn-light mt-4"
          >
            Réinitialiser
          </button>
        </div>
      )}
    </div>
  );
}
