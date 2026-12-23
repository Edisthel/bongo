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
          <div className="lg:col-span-5">
            <p className="eyebrow eyebrow-dark">Nous joindre</p>
            <h2 className="display mt-3 text-3xl text-ink md:text-4xl">
              Un contact direct, sur le terrain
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
                      className="mt-1.5 block font-display text-lg font-semibold text-ink transition-colors hover:text-forest"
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
                  className="btn btn-light !py-2.5 text-sm"
                >
                  Facebook
                </a>
                <a
                  href="https://www.linkedin.com/company/FBM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-light !py-2.5 text-sm"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <p className="eyebrow eyebrow-dark">Comment ça marche</p>
          <h2 className="display mt-3 max-w-2xl text-[clamp(2.4rem,1.5rem+2.8vw,4rem)] text-ink">
            Agir avec nous en 3 étapes
          </h2>

          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.number} className="card reveal p-7">
                <span className="font-display text-3xl font-semibold text-sun">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">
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
