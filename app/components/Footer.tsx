import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "../content";

function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
      <path
        d="M5 27V12.5C5 8 8.5 5 12 5s7 3 7 7.5V27h-4.5V13a2.5 2.5 0 0 0-5 0v14Z"
        fill="currentColor"
      />
      <path
        d="M17.5 27V16.5c0-3.6 2.6-6 5.5-6s5 2.4 5 6V27h-4V17a1.5 1.5 0 0 0-3 0v10Z"
        fill="currentColor"
        opacity="0.75"
      />
    </svg>
  );
}

const footerLinks = [
  {
    title: "Explorer",
    links: [
      { href: "/cfb", label: "Le corridor" },
      { href: "/gestion", label: "Gestion" },
      { href: "/autres", label: "Activités" },
      { href: "/news", label: "Projets" },
    ],
  },
  {
    title: "Agir",
    links: [
      { href: "/contact", label: "Nous soutenir" },
      { href: "/news", label: "Nos études" },
      { href: "/contact", label: "Partenaires" },
      { href: "/contact", label: "Nous écrire" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-canopy-2 text-on-dark">
      <div className="container-x py-16 sm:py-20">
        {/* Bloc contact en tête du footer */}
        <div className="grid gap-10 border-b border-line-dark pb-14 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <h2 className="font-display text-[34px] font-medium leading-[1.08] tracking-[-0.02em] text-balance text-white sm:text-[44px]">
            <span className="font-script font-normal tracking-[0.005em] text-[#9fd8b8]">
              Restons
            </span>{" "}
            en lien avec le terrain.
          </h2>
          <div>
            <p className="mb-4 text-[15px] text-on-dark-muted">
              Une question, un partenariat ou une mission de terrain ? Écrivez-nous,
              nous répondons avec plaisir.
            </p>
            <div className="flex items-center gap-2 rounded-full bg-white p-1.5 pl-5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex h-10 min-w-0 flex-1 items-center truncate text-[15px] text-ink hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              <Link
                href="/contact"
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-forest px-5 text-[14px] font-medium text-white transition-colors hover:bg-forest-hover"
              >
                Écrire
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Colonnes */}
        <div className="grid gap-10 pt-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 text-white">
              <LogoMark />
              <span className="font-display text-[15px] font-semibold leading-[1.02] tracking-[-0.01em] text-white">
                Bongolava
                <br />
                Maitso
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-on-dark-muted">
              Association locale à but non lucratif. Nous gérons l&apos;Aire
              Protégée du Corridor Forestier Bongolava et accompagnons les
              communautés locales de la région Sofia, à Madagascar.
            </p>
            <address className="mt-5 text-[13px] leading-relaxed text-on-dark-muted not-italic">
              Port-Bergé, Région Sofia
              <br />
              Madagascar
            </address>
          </div>

          {footerLinks.map((column) => (
            <div key={column.title}>
              <h3 className="font-script text-[20px] font-normal text-[#9fd8b8]">{column.title}</h3>
              <ul className="mt-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-10 items-center text-[14px] text-on-dark/90 transition-colors hover:text-white hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-script text-[20px] font-normal text-[#9fd8b8]">Contact</h3>
            <ul className="mt-3">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex min-h-10 items-center text-[14px] text-on-dark/90 transition-colors hover:text-white hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex min-h-10 items-center text-[14px] text-on-dark/90 transition-colors hover:text-white hover:underline"
                >
                  {CONTACT_PHONE}
                </a>
              </li>
            </ul>
            <div className="mt-3 flex gap-2">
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
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line-dark pt-6 text-[12px] text-on-dark-muted sm:flex-row sm:justify-between">
          <p>&copy; {year} Bongolava Maitso (FBM). Tous droits réservés.</p>
          <p>Aire Protégée du Corridor Forestier Bongolava</p>
        </div>
      </div>
    </footer>
  );
}
