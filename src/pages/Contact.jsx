import { useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";
import { t } from "../i18n/translations.js";
import { site } from "../site.config.js";

// Set in .env as VITE_CONTACT_API_URL (see .env.example). Read at build
// time by Vite — must be set to the backend's real deployed URL before
// going live; localhost only works while both projects run locally.
const CONTACT_API_URL = import.meta.env.VITE_CONTACT_API_URL;

const initialForm = { name: "", email: "", message: "", website: "" };

export default function Contact() {
  const { lang } = useLanguage();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [fieldErrors, setFieldErrors] = useState({});

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setFieldErrors({});

    try {
      const res = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        const errors = {};
        for (const issue of data.details || []) errors[issue.field] = issue.message;
        setFieldErrors(errors);
        setStatus("error");
        return;
      }

      setForm(initialForm);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="text-3xl font-bold text-ink">{t(lang, "contact.heading", "Get in Touch")}</h1>
      <p className="mt-3 text-black/60">
        {t(lang, "contact.intro", "We'd love to hear from you.")}
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        <a
          href={`tel:${site.phone.replace(/\s/g, "")}`}
          className="rounded-2xl border border-black/5 p-6 text-center transition-shadow hover:shadow-md"
        >
          <div className="text-sm font-semibold uppercase tracking-wide text-black/60">
            {t(lang, "contact.call", "Call")}
          </div>
          <div className="mt-2 font-medium text-ink">{site.phone}</div>
        </a>
        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-black/5 p-6 text-center transition-shadow hover:shadow-md"
        >
          <div className="text-sm font-semibold uppercase tracking-wide text-black/60">
            {t(lang, "contact.whatsapp", "WhatsApp")}
          </div>
          <div className="mt-2 font-medium text-ink">
            {t(lang, "contact.whatsappCta", "Message us")}
          </div>
        </a>
        <a
          href={`mailto:${site.email}`}
          className="rounded-2xl border border-black/5 p-6 text-center transition-shadow hover:shadow-md"
        >
          <div className="text-sm font-semibold uppercase tracking-wide text-black/60">
            {t(lang, "contact.email", "Email")}
          </div>
          <div className="mt-2 font-medium text-ink">{site.email}</div>
        </a>
      </div>

      <p className="mt-10 text-center text-sm text-black/60">{site.address}</p>

      <div className="mx-auto mt-16 max-w-xl">
        {!CONTACT_API_URL ? (
          <p className="rounded-2xl border border-black/5 bg-black/[0.03] p-6 text-center text-sm text-black/60">
            {t(lang, "contact.notConnectedPrefix", "Contact form isn't connected yet — set ")}
            <code className="rounded bg-black/5 px-1">VITE_CONTACT_API_URL</code>
            {t(lang, "contact.notConnectedMiddle", " in ")}
            <code className="rounded bg-black/5 px-1">.env</code>
            {t(
              lang,
              "contact.notConnectedSuffix",
              " to the backend's URL. Until then, use one of the options above.",
            )}
          </p>
        ) : status === "success" ? (
          <p className="rounded-2xl border border-black/5 p-6 text-center text-ink">
            {t(
              lang,
              "contact.successMessage",
              "Thanks — your message is on its way. We'll get back to you soon.",
            )}
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
            <h2 className="text-lg font-semibold text-ink">
              {t(lang, "contact.formHeading", "Or send a message directly")}
            </h2>

            {/* Honeypot — real visitors never see this field. Visually
                hidden (not type="hidden", some bots skip that) and pulled
                out of tab order / screen readers. */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor="website">Leave this field empty</label>
              <input
                type="text"
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="contact-name" className="sr-only">
                {t(lang, "contact.namePlaceholder", "Your name")}
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                placeholder={t(lang, "contact.namePlaceholder", "Your name")}
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-black/10 px-4 py-3 text-ink outline-none focus:border-black/30"
              />
              {fieldErrors.name && <p className="mt-1 text-sm text-red-600">{fieldErrors.name}</p>}
            </div>

            <div>
              <label htmlFor="contact-email" className="sr-only">
                {t(lang, "contact.emailPlaceholder", "Your email")}
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                placeholder={t(lang, "contact.emailPlaceholder", "Your email")}
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-black/10 px-4 py-3 text-ink outline-none focus:border-black/30"
              />
              {fieldErrors.email && (
                <p className="mt-1 text-sm text-red-600">{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="sr-only">
                {t(lang, "contact.messagePlaceholder", "How can we help?")}
              </label>
              <textarea
                id="contact-message"
                name="message"
                placeholder={t(lang, "contact.messagePlaceholder", "How can we help?")}
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="w-full rounded-xl border border-black/10 px-4 py-3 text-ink outline-none focus:border-black/30"
              />
              {fieldErrors.message && (
                <p className="mt-1 text-sm text-red-600">{fieldErrors.message}</p>
              )}
            </div>

            {status === "error" && Object.keys(fieldErrors).length === 0 && (
              <p className="text-sm text-red-600">
                {t(
                  lang,
                  "contact.genericError",
                  "Something went wrong sending your message. Please try again, or use one of the options above.",
                )}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="rounded-xl px-6 py-3 font-medium text-white transition-opacity disabled:opacity-60"
              style={{ backgroundColor: site.themeColor }}
            >
              {status === "submitting"
                ? t(lang, "contact.sending", "Sending…")
                : t(lang, "contact.send", "Send message")}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
