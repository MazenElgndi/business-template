// @ts-check
// ============================================================================
// Chrome-level UI strings for the language toggle — nav labels, buttons,
// form fields, headings that live in JSX rather than site.config.js.
//
// Deliberately NOT covered here: site.config.js content (hero title/
// subtitle, service titles/descriptions, about body, gallery captions,
// footerNote). That's freeform per-client business copy — a freelancer
// reusing this template writes it once, in whatever language the client's
// site should be in, exactly like every other site.config.js field. Two
// content sources per field (an English one in site.config.js and a
// parallel Arabic one here) would mean writing everything twice and
// keeping both in sync by hand for every future client — the opposite of
// site.config.js's own "change it in one place" design. If a client site
// genuinely needs bilingual *content* (not just bilingual chrome), that's
// a bigger, more deliberate decision than a template default should make
// automatically.
//
// nav is keyed by path (not by matching English label text) because
// paths are the structural, stable part — if a client's site.config.js
// adds a 6th nav item for a new page, resolve() below falls back to that
// item's own site.config.js label instead of breaking.
// ============================================================================

export const translations = {
  ar: {
    nav: {
      "/": "الرئيسية",
      "/about": "من نحن",
      "/services": "خدماتنا",
      "/gallery": "معرض الصور",
      "/contact": "تواصل معنا",
    },
    footer: {
      quickLinks: "روابط سريعة",
      contact: "تواصل",
      rightsReserved: "جميع الحقوق محفوظة",
    },
    home: {
      whatWeOffer: "ماذا نقدّم",
    },
    services: {
      heading: "خدماتنا",
    },
    gallery: {
      heading: "معرض الصور",
    },
    contact: {
      heading: "تواصل معنا",
      intro: "يسعدنا التواصل معك.",
      call: "اتصال",
      whatsapp: "واتساب",
      whatsappCta: "راسلنا",
      email: "البريد الإلكتروني",
      notConnectedPrefix: "نموذج التواصل غير مفعّل بعد — يجب ضبط قيمة ",
      notConnectedMiddle: " في ملف ",
      notConnectedSuffix: " لتشير إلى رابط الخادم. حتى ذلك الحين، استخدم إحدى وسائل التواصل أعلاه.",
      successMessage: "شكرًا لك — رسالتك في طريقها إلينا. سنتواصل معك قريبًا.",
      formHeading: "أو أرسل رسالة مباشرة",
      namePlaceholder: "اسمك",
      emailPlaceholder: "بريدك الإلكتروني",
      messagePlaceholder: "كيف يمكننا مساعدتك؟",
      genericError: "حدث خطأ أثناء إرسال رسالتك. حاول مرة أخرى، أو استخدم إحدى الوسائل أعلاه.",
      sending: "جارٍ الإرسال…",
      send: "إرسال الرسالة",
    },
    notFound: {
      eyebrow: "404",
      heading: "الصفحة غير موجودة",
      body: "الصفحة التي تبحث عنها غير موجودة، أو ربما يكون الرابط قديمًا.",
      backTo: "العودة إلى",
    },
  },
};

/**
 * Resolves a dotted chrome-string path ("footer.quickLinks") for the
 * current language, falling back to the given English default whenever
 * the language is English, or a key is missing (a page added after this
 * dictionary was written, a typo, etc.) — never a blank string or a
 * thrown error for something as low-stakes as UI copy.
 * @param {"en" | "ar"} lang
 * @param {string} path
 * @param {string} fallback
 * @returns {string}
 */
export function t(lang, path, fallback) {
  if (lang !== "ar") return fallback;
  const value = path.split(".").reduce((obj, key) => obj?.[key], translations.ar);
  return typeof value === "string" ? value : fallback;
}

/**
 * Same fallback behavior as t(), specifically for site.config.js's `nav`
 * array, since those are keyed by path rather than a dotted string.
 * @param {"en" | "ar"} lang
 * @param {string} navPath
 * @param {string} fallback
 * @returns {string}
 */
export function tNav(lang, navPath, fallback) {
  if (lang !== "ar") return fallback;
  return translations.ar.nav[navPath] ?? fallback;
}
