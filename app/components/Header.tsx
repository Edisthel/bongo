"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS } from "../content";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** En-tête posé sur le hero sombre : logo, nav en pastille de verre centrée, CTA. */
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="relative z-40 flex items-center justify-between gap-4 px-4 pt-4 sm:px-6 sm:pt-5 lg:px-7">
      <Link
        href="/"
        aria-label="Bongolava Maitso — accueil"
        className="inline-flex min-h-10 items-center gap-2 text-white"
      >
        <svg viewBox="0 0 28 28" className="size-7" aria-hidden="true">
          <circle cx="20.5" cy="7.5" r="3.2" fill="currentColor" opacity="0.85" />
          <path d="M2 23 11 8l9 15z" fill="currentColor" />
          <path d="M14.5 23 20 14l6 9z" fill="currentColor" opacity="0.7" />
        </svg>
        <span className="font-sans text-[21px] font-semibold tracking-[-0.01em]">
          Bongolava Maitso
        </span>
      </Link>

      <nav
        aria-label="Navigation principale"
        className="header-glass absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full p-1 lg:flex"
      >
        {NAV_LINKS.map((link) => {
          const active = isActive(pathname, link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`inline-flex h-10 items-center rounded-full px-4 text-[13px] font-medium text-white transition-colors hover:bg-white/15 ${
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
          href="/contact"
          aria-label="Nous écrire"
          className="header-glass relative hidden size-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/25 sm:inline-flex"
        >
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </Link>
        <Link
          href="/contact"
          className="hidden h-10 items-center rounded-full bg-forest px-5 text-[13px] font-medium text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18),0_6px_18px_-8px_rgb(28_66_50/0.8)] transition-colors hover:bg-forest-dark sm:inline-flex"
        >
          Nous soutenir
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

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="absolute inset-x-4 top-full z-50 mt-2 rounded-[14px] border border-white/10 bg-forest-dark/95 p-2 shadow-2xl backdrop-blur-md sm:inset-x-6 lg:hidden"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                aria-current={active ? "page" : undefined}
                className={`flex h-11 items-center rounded-full px-4 text-[14px] font-medium text-white ${
                  active ? "bg-white/15" : "hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={close}
            className="btn btn-sun mt-2 w-full"
          >
            Nous soutenir
          </Link>
        </nav>
      )}
    </header>
  );
}
