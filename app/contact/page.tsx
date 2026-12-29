import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../components/PageHero";
import ContactForm from "../components/ContactForm";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "../content";

export const metadata: Metadata = {
  title: "Contact & partenariats",
  description:
    "Contactez Fikambanana Bongolava Maitso à Port-Bergé (région Sofia, Madagascar) : partenariat, soutien aux projets, visite du corridor forestier ou demande d'information.",
  alternates: { canonical: "/contact/" },
};

const steps = [
  {
    number: "01",
    title: "Vous nous écrivez",
    text: "Décrivez votre projet, votre demande ou votre envie de soutenir l'association.",
  },
  {
    number: "02",
    title: "Nous échangeons",
    text: "L'équipe revient vers vous pour préciser les besoins, le calendrier et les modalités.",
  },
  {
    number: "03",
    title: "Nous agissons ensemble",
    text: "Partenariat, mécénat, mission de terrain ou visite : nous passons à l'action.",
  },
];

const infos = [
  {
    label: "Adresse",
    value: "Port-Bergé, Région Sofia, Madagascar",
    href: null,
  },
  {
    label: "E-mail",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    label: "Téléphone",
    value: CONTACT_PHONE,
    href: CONTACT_PHONE_HREF,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact · Partenariats"
        title="Écrivons la suite ensemble"
        description="Une question sur le corridor, un projet de partenariat, une visite ou un soutien ? L'équipe de Bongolava Maitso vous répond."
        image="/img/equi-2.webp"
        imageAlt="Équipe de Bongolava Maitso sur le terrain"
      />

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="eyebrow">Nous joindre</p>
            <h2 className="mt-4 font-display text-[32px] font-medium leading-[1.06] tracking-[-0.025em] text-ink sm:text-[40px]">
              <span className="block font-script text-[1.1em] font-normal leading-[0.92] tracking-[0.005em] text-forest">
                Sur le terrain
              </span>
              Un contact direct
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-body">
              Basée à Port-Bergé, notre équipe travaille au plus près des
              communautés du corridor forestier Bongolava.
            </p>

            <ul className="mt-8 space-y-4">
              {infos.map((info) => (
                <li key={info.label} className="card p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">
                    {info.label}
                  </p>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="mt-1.5 block break-all font-display text-lg font-semibold text-ink transition-colors hover:text-forest"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="mt-1.5 font-display text-lg font-semibold text-ink">
                      {info.value}
                    </p>
                  )}
                </li>
              ))}
            </ul>

            <div className="card mt-6 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">
                Réseaux sociaux
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href="https://www.facebook.com/profile.php?id=100087973928660"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline h-10 text-sm"
                >
                  Facebook
                </a>
                <a
                  href="https://www.linkedin.com/company/FBM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline h-10 text-sm"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <p className="eyebrow">Comment ça marche</p>
          <h2 className="mt-4 max-w-3xl font-display text-[34px] font-medium leading-[1.06] tracking-[-0.025em] text-ink sm:text-[46px]">
            Agir avec nous en{" "}
            <span className="font-script text-[1.06em] font-normal leading-[0.95] tracking-[0.005em] text-forest">
              3 étapes
            </span>
          </h2>

          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.number} className="card reveal p-7">
                <span className="font-display text-3xl font-semibold text-forest">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-[22px] font-medium leading-tight tracking-[-0.015em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8">
            <Link href="/news" className="btn btn-primary">
              Voir nos projets
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
