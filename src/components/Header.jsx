import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { tNav } from "../i18n/translations.js";
import { site } from "../site.config.js";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { lang, toggleLang } = useLanguage();

  // Shows the language you'd switch TO, each name kept in its own
  // script/language on purpose — that's the standard convention for
  // language switchers (an Arabic reader looks for "English", not its
  // Arabic translation, and vice versa).
  const switchToLabel = lang === "ar" ? "English" : "العربية";

  return (
    <header
      className="sticky top-0 z-50 w-full text-white shadow-sm"
      style={{ backgroundColor: site.themeColor }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-xl font-bold tracking-tight">
          {site.logoText}
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium uppercase tracking-wide md:flex">
          {site.nav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "text-white" : "text-white/80 hover:text-white transition-colors"
              }
            >
              {tNav(lang, item.path, item.label)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={toggleLang}
            className="rounded-full border border-white/40 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-white/90 transition-colors hover:border-white hover:text-white"
          >
            {switchToLabel}
          </button>
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="inline-flex rounded-full bg-white px-5 py-2 text-sm font-semibold shadow-sm transition-colors hover:opacity-90"
            style={{ color: site.themeColor }}
          >
            {site.phone}
          </a>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="flex flex-col gap-1 border-t border-white/15 px-6 py-4 md:hidden"
        >
          {site.nav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-3 text-sm font-medium uppercase tracking-wide text-white/90 hover:bg-white/10"
            >
              {tNav(lang, item.path, item.label)}
            </NavLink>
          ))}
          <button
            onClick={() => {
              toggleLang();
              setOpen(false);
            }}
            className="mt-2 rounded-lg border border-white/30 px-2 py-3 text-center text-sm font-medium uppercase tracking-wide text-white/90 hover:bg-white/10"
          >
            {switchToLabel}
          </button>
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="mt-2 rounded-full bg-white px-4 py-2 text-center text-sm font-semibold"
            style={{ color: site.themeColor }}
          >
            {site.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
