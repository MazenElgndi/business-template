import ServiceCard from "../components/ServiceCard.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { t } from "../i18n/translations.js";
import { site } from "../site.config.js";

export default function Services() {
  const { lang } = useLanguage();
  const { ref: gridRef, isRevealed: gridRevealed } = useReveal();

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-center text-3xl font-bold text-ink">
        {t(lang, "services.heading", "Our Services")}
      </h1>
      <p className="mx-auto mt-3 max-w-xl text-center text-black/60">{site.tagline}</p>
      <div
        ref={gridRef}
        className={`mt-12 grid gap-6 transition-all duration-700 ease-out sm:grid-cols-2 lg:grid-cols-4 ${
          gridRevealed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        {site.services.map((s) => (
          <ServiceCard key={s.title} {...s} />
        ))}
      </div>
    </section>
  );
}
