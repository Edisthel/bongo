"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "../content";

const SUBJECTS = [
  "Devenir partenaire",
  "Soutenir un projet",
  "Visiter le corridor",
  "Recherche ou stage",
  "Autre demande",
];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = [`Nom : ${name}`, `E-mail : ${email}`, "", message].join("\n");
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `[Bongolava Maitso] ${subject}`,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSent(true);
  }

  const label = "mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.08em] text-faint";

  return (
    <form onSubmit={handleSubmit} className="rounded-[26px] border border-line bg-white p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="nom" className={label}>
            Nom
          </label>
          <input
            id="nom"
            name="nom"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Votre nom"
            className="field"
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="email" className={label}>
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vous@exemple.com"
            className="field"
            autoComplete="email"
          />
        </div>
      </div>
      <div className="mt-4">
        <label htmlFor="sujet" className={label}>
          Sujet
        </label>
        <select
          id="sujet"
          name="sujet"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="field"
        >
          {SUBJECTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-4">
        <label htmlFor="message" className={label}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Expliquez-nous votre demande en quelques lignes."
          className="field field-area"
        />
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary">
          Préparer l&apos;e-mail
        </button>
        <p className="text-[12px] text-faint">
          Ouvre votre logiciel de messagerie. Aucune donnée n&apos;est envoyée à
          un serveur.
        </p>
      </div>
      {sent && (
        <p className="mt-4 rounded-[18px] bg-success-soft px-4 py-3 text-sm text-success" role="status">
          Si votre logiciel de messagerie ne s&apos;ouvre pas, écrivez-nous à{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}
    </form>
  );
}
