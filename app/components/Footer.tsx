import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, NAV_LINKS } from "../content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 bg-canopy-2 text-on-dark sm:mt-28">
      <div className="container-x">
        <div className="grid gap-8 border-b border-white/10 py-14 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:py-20">
          <div>
            <p className="eyebrow eyebrow-dark">Agir avec nous</p>
            <h2 className="display mt-4 max-w-2xl text-[clamp(2rem,1.4rem+2.4vw,3.2rem)] text-white">
              La forêt et ses communautés méritent notre engagement.
            </h2>
          </div>
          <div className="flex flex-col gap-4 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-on-dark/70 lg:text-right">
              Soutien financier, partenariat, mission de terrain ou simple
              question : chaque geste compte pour le corridor et ses
              communautés.
            </p>
            <div className="flex flex-wrap gap-2 lg:justify-end">
              <Link href="/contact" className="btn btn-sun">
                Devenir partenaire
              </Link>
              <Link href="/news" className="btn btn-outline-light">
                Voir nos études
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-10 py-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5 text-white">
              <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
                <circle cx="23.5" cy="8" r="3.2" fill="currentColor" opacity="0.55" />
                <path d="M3 26 13 6l10 20z" fill="currentColor" />
                <path d="M17 26 22.5 15 29 26z" fill="currentColor" opacity="0.72" />
              </svg>
              <span className="flex flex-col font-display text-[17px] font-semibold uppercase leading-[0.95] tracking-[0.02em]">
                <span>Bongolava</span>
                <span>Maitso</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-on-dark/65">
              Association locale à but non lucratif. Nous gérons l&apos;Aire
              Protégée du Corridor Forestier Bongolava et accompagnons le
              développement des communautés locales de la région Sofia, à
              Madagascar.
            </p>
            <div className="mt-6 flex gap-2">
              <a
                href="https://www.facebook.com/profile.php?id=100087973928660"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bongolava Maitso sur Facebook"
                className="grid size-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/15"
              >
                <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/FBM"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bongolava Maitso sur LinkedIn"
                className="grid size-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/15"
              >
                <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.2 8h4.6v12.8H.2V8Zm7.4 0h4.4v1.8h.1c.6-1.1 2.1-2.3 4.3-2.3 4.6 0 5.4 3 5.4 6.9v6.4h-4.6v-5.7c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3v5.8H7.6V8Z" />
                </svg>
              </a>
              <a
                href="https://www.twitter.com/FBM"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bongolava Maitso sur X (Twitter)"
                className="grid size-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/15"
              >
                <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                  <path d="M18.9 2H22l-7.1 8.1L23.2 22h-6.6l-5.1-6.7L5.6 22H2.5l7.6-8.7L1.3 2h6.8l4.6 6.1L18.9 2Zm-1.2 18h1.7L7.4 3.8H5.6L17.7 20Z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-leaf">
              Explorer
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-on-dark/75 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-leaf">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-on-dark/75">
              <li>Port-Bergé, Région Sofia, Madagascar</li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-white">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a href={CONTACT_PHONE_HREF} className="transition-colors hover:text-white">
                  {CONTACT_PHONE}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-2 py-5 text-xs text-on-dark/50 sm:flex-row sm:items-center">
          <p>&copy; {year} Bongolava Maitso (FBM). Tous droits réservés.</p>
          <p>Aire Protégée du Corridor Forestier Bongolava</p>
        </div>
      </div>
    </footer>
  );
}
