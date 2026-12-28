"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS } from "../content";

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

function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
      <circle cx="23.5" cy="8" r="3.2" fill="currentColor" opacity="0.55" />
      <path d="M3 26 13 6l10 20z" fill="currentColor" />
      <path d="M17 26 22.5 15 29 26z" fill="currentColor" opacity="0.72" />
    </svg>
  );
}

/** En-tête à 2 niveaux du template conservation : barre utilitaire verte, puis nav transparente sur le hero. */
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="relative z-40 w-full">
      {/* Barre utilitaire */}
      <div className="header-round hidden h-11 items-center text-[12px] font-medium sm:block">
        <div className="container-x flex items-center justify-between">
          <ul className="flex items-center gap-6">
            {UTILITY_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-on-dark/85 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <span className="inline-flex items-center gap-1.5 text-on-dark/85">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21M12 3C9.5 5.7 8.2 8.7 8.2 12s1.3 6.3 3.8 9" />
            </svg>
            FR
          </span>
        </div>
      </div>

      {/* Navigation principale */}
      <div className="container-x">
        <div className="flex h-[76px] items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Bongolava Maitso — accueil"
            className="inline-flex min-h-10 items-center gap-2.5 text-white"
          >
            <LogoMark />
            <span className="flex flex-col font-display text-[17px] font-semibold uppercase leading-[0.95] tracking-[0.02em]">
              <span>Bongolava</span>
              <span>Maitso</span>
            </span>
          </Link>

          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex h-10 items-center rounded-full px-3.5 text-[13.5px] font-medium text-white transition-colors hover:bg-white/15 ${
                    active ? "bg-white/15" : ""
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
              className="header-glass hidden h-10 items-center gap-2 rounded-full px-4 text-[13px] text-white/85 transition-colors hover:bg-white/25 md:inline-flex"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              Rechercher…
            </Link>
            <Link
              href="/contact"
              className="btn btn-light hidden h-10 !px-5 !text-[13px] sm:inline-flex"
            >
              Soutenir
            </Link>
            <button
              type="button"
              className="header-glass inline-flex size-10 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/25 lg:hidden"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 5h16M4 12h16M4 19h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="fixed inset-x-3 top-[5rem] z-50 sm:top-[7.5rem] rounded-[18px] border border-white/10 bg-canopy/95 p-2 text-white shadow-float backdrop-blur-md lg:hidden"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                aria-current={active ? "page" : undefined}
                className={`flex h-11 items-center rounded-full px-4 text-[14px] font-medium ${
                  active ? "bg-white/15" : "hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href="/contact" onClick={close} className="btn btn-light mt-2 w-full">
            Soutenir
          </Link>
        </nav>
      )}
    </header>
  );
}
