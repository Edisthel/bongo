"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, NAV_LINKS } from "../content";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const UTILITY_LINKS = [
  { href: "/news", label: "Nos études" },
  { href: "/contact", label: "Partenaires" },
  { href: "/cfb", label: "Notre histoire" },
  { href: "/contact", label: "Contact" },
];

function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

/** En-tête à 2 niveaux du template conservation : barre utilitaire verte, puis nav transparente sur le hero. */
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      {/* Barre utilitaire */}
      <div className="header-round hidden text-white sm:block">
        <div className="container-x flex h-11 items-center justify-between gap-4">
          <nav
            aria-label="Liens utiles"
            className="no-scrollbar -ml-1.5 flex min-w-0 items-center overflow-x-auto"
          >
            {UTILITY_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex h-10 shrink-0 items-center px-2 text-[12px] text-white/90 transition-colors hover:text-white hover:underline sm:px-3.5 sm:text-[13px]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <span className="flex h-10 shrink-0 items-center gap-1.5 px-2 text-[13px] font-medium text-white">
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
              <path d="M2 12h20" />
            </svg>
            FR
          </span>
        </div>
      </div>

      {/* Navigation principale */}
      <div className="container-x flex h-[76px] items-center justify-between gap-6 text-white">
        <Link
          href="/"
          aria-label="Bongolava Maitso — accueil"
          className="flex min-h-11 shrink-0 items-center"
        >
          <span className="inline-flex items-center gap-2.5">
            <LogoMark className="size-8" />
            <span className="font-display text-[15px] font-semibold leading-[1.02] tracking-[-0.01em] text-white">
              Bongolava
              <br />
              Maitso
            </span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-10 items-center rounded-full px-3 text-[14px] transition-colors ${
                  active
                    ? "text-white underline decoration-white/60 underline-offset-4"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/news"
            aria-label="Rechercher"
            className="header-glass hidden h-10 w-[150px] items-center gap-2 rounded-full px-4 text-[13px] text-white/90 transition-colors hover:bg-white/20 md:flex"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
            Rechercher…
          </Link>
          <Link
            href="/news"
            aria-label="Rechercher"
            className="grid size-10 place-items-center rounded-full border border-white/35 text-white transition-colors hover:border-white hover:bg-white/10 md:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
          </Link>
          <Link
            href="/contact"
            className="btn btn-light hidden h-10 px-4 text-[13px] sm:inline-flex"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
              <path d="m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95" />
              <path d="m2 15 6 6" />
              <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91" />
            </svg>
            <span>Soutenir</span>
          </Link>
          <button
            type="button"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-white/35 text-white transition-colors hover:border-white hover:bg-white/10 lg:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 5h16" />
                <path d="M4 12h16" />
                <path d="M4 19h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-canopy-2 text-white lg:hidden"
        >
          <div className="container-x flex h-[76px] shrink-0 items-center justify-between">
            <Link
              href="/"
              onClick={close}
              aria-label="Bongolava Maitso — accueil"
              className="flex min-h-11 shrink-0 items-center"
            >
              <span className="inline-flex items-center gap-2.5">
                <LogoMark className="size-8" />
                <span className="font-display text-[15px] font-semibold leading-[1.02] tracking-[-0.01em] text-white">
                  Bongolava
                  <br />
                  Maitso
                </span>
              </span>
            </Link>
            <button
              type="button"
              onClick={close}
              aria-label="Fermer le menu"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-white/35 text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav aria-label="Navigation mobile" className="container-x flex flex-1 flex-col pt-2">
            <ul className="border-t border-line-dark">
              {NAV_LINKS.map((link, i) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href} className="border-b border-line-dark">
                    <Link
                      href={link.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between gap-4 py-4 transition-colors ${
                        active ? "text-[#9fd8b8]" : "text-white hover:text-[#9fd8b8]"
                      }`}
                    >
                      <span className="font-display text-[32px] font-medium leading-none tracking-[-0.03em]">
                        {link.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`font-script text-[20px] leading-none ${
                          active ? "text-[#9fd8b8]" : "text-white/40"
                        }`}
                      >
                        0{i + 1}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-auto pb-8 pt-10">
              <p className="eyebrow eyebrow-dark">Restons en lien</p>
              <div className="mt-3 flex flex-col items-start gap-1 text-[14px] text-on-dark-muted">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex min-h-9 items-center break-all transition-colors hover:text-white"
                >
                  {CONTACT_EMAIL}
                </a>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex min-h-9 items-center transition-colors hover:text-white"
                >
                  {CONTACT_PHONE}
                </a>
              </div>
              <Link
                href="/contact"
                onClick={close}
                className="btn btn-light mt-5 h-12 w-full text-[15px]"
              >
                Soutenir
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
