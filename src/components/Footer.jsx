import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { t, tNav } from "../i18n/translations.js";
import { site } from "../site.config.js";

export default function Footer() {
  const year = new Date().getFullYear();
  const { lang } = useLanguage();

  return (
    <footer className="text-white" style={{ backgroundColor: site.themeColor }}>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 text-center md:grid-cols-3 md:text-left">
        <div>
          <div className="text-xl font-bold">{site.logoText}</div>
          <p className="mt-3 text-sm text-white/80">{site.footerNote}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest">
            {t(lang, "footer.quickLinks", "Quick Links")}
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {site.nav.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="hover:text-white transition-colors">
                  {tNav(lang, item.path, item.label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest">
            {t(lang, "footer.contact", "Contact")}
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>{site.phone}</li>
            <li>{site.email}</li>
            <li>{site.address}</li>
          </ul>
          <div className="mt-4 flex justify-center gap-3 md:justify-start">
            {Object.entries(site.social).map(([key, url]) => (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 text-xs uppercase hover:border-white"
                aria-label={key}
              >
                {key[0]}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/20 px-6 py-5 text-center text-xs uppercase tracking-widest text-white/70">
        © {year} {site.logoText} — {t(lang, "footer.rightsReserved", "All Rights Reserved")}.
      </div>
    </footer>
  );
}
