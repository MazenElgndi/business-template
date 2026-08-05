import { useLanguage } from "../context/LanguageContext.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { t } from "../i18n/translations.js";
import { site } from "../site.config.js";

export default function Gallery() {
  const { lang } = useLanguage();
  const { ref: gridRef, isRevealed: gridRevealed } = useReveal();

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="text-center text-3xl font-bold text-ink">
        {t(lang, "gallery.heading", "Gallery")}
      </h1>
      <div
        ref={gridRef}
        className={`mt-12 grid gap-4 transition-all duration-700 ease-out sm:grid-cols-2 lg:grid-cols-3 ${
          gridRevealed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        {site.gallery.map((img, i) => (
          <img
            key={i}
            src={img.src}
            alt={img.alt}
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-sm"
            loading="lazy"
          />
        ))}
      </div>
    </section>
  );
}
