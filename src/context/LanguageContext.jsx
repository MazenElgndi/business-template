// @ts-check
import { createContext, useCallback, useContext, useEffect, useState } from "react";

/* eslint-disable react-refresh/only-export-components -- this file
   co-locates the Provider component with getInitialLang and useLanguage,
   the standard React Context shape (context object + provider + consumer
   hook together, so nothing importing "the language context" has to
   remember which of three files it's in). Losing Fast Refresh's
   state-preserving hot-reload here just means a full reload on edit,
   same tradeoff already accepted in icons.jsx. */

// Scope note (see CHANGELOG.md, "Round 7"): this toggles the site's UI
// *chrome* — nav, buttons, form labels, headings that aren't part of
// site.config.js — not the freeform business copy in site.config.js
// (hero text, service descriptions, about paragraph, gallery captions).
// That content is written once, in whichever language the freelancer
// enters it in for a given client, exactly like every other field in
// site.config.js. Translating arbitrary per-client marketing copy isn't
// something this can safely automate — see translations.js for the
// full reasoning.

const STORAGE_KEY = "site-lang";
const SUPPORTED_LANGS = ["en", "ar"];
const DEFAULT_LANG = "en";

/**
 * @param {string} value
 * @returns {value is "en" | "ar"}
 */
function isSupportedLang(value) {
  return SUPPORTED_LANGS.includes(value);
}

/**
 * Determines which language to render on first load, in priority order:
 * 1. A previously-saved choice in localStorage (the user already told us).
 * 2. The browser's own language setting, if it's Arabic.
 * 3. The default (English).
 *
 * Exported on its own (not just used inside the provider) so it can be
 * unit-tested directly without mounting a component.
 * @returns {"en" | "ar"}
 */
export function getInitialLang() {
  if (typeof window !== "undefined") {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && isSupportedLang(stored)) return stored;
    } catch {
      // localStorage can throw in private-browsing / storage-disabled
      // contexts — treat that exactly like "nothing was stored" instead
      // of crashing the app over a language preference.
    }
  }

  if (typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("ar")) {
    return "ar";
  }

  return DEFAULT_LANG;
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  // Keep <html lang>/<html dir> and the saved preference in sync with
  // state. <html dir="rtl"> is what makes the browser's own text
  // direction, form-field alignment, etc. flip for Arabic — this is a
  // standards-based switch, not a from-scratch mirrored layout (see
  // translations.js for why a fully mirrored RTL layout is out of scope
  // here).
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Persistence is a nice-to-have; failing to save shouldn't block
      // the language from applying for the rest of this visit.
    }
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((current) => (current === "en" ? "ar" : "en"));
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang }}>{children}</LanguageContext.Provider>
  );
}

/** @returns {{ lang: "en" | "ar", toggleLang: () => void }} */
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be called from inside a <LanguageProvider>");
  }
  return ctx;
}
