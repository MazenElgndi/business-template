import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { t } from "../i18n/translations.js";
import { site } from "../site.config.js";

export default function NotFound() {
  const { lang } = useLanguage();

  return (
    <section className="mx-auto max-w-2xl px-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-black/40">
        {t(lang, "notFound.eyebrow", "404")}
      </p>
      <h1 className="mt-3 text-3xl font-bold text-ink">
        {t(lang, "notFound.heading", "Page not found")}
      </h1>
      <p className="mt-3 text-black/60">
        {t(
          lang,
          "notFound.body",
          "The page you're looking for doesn't exist, or the link may be outdated.",
        )}
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-xl px-6 py-3 font-medium text-white"
        style={{ backgroundColor: site.themeColor }}
      >
        {t(lang, "notFound.backTo", "Back to")} {site.name}
      </Link>
    </section>
  );
}
