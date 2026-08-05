// @ts-check
// ============================================================================
// ملف الإعدادات المركزي — كل محتوى الموقع من هنا.
// عايز تحوّل الموقع لعيادة/شركة/مطعم/بورتفوليو تاني؟ غيّر القيم هنا بس،
// من غير ما تلمس أي صفحة أو كومبوننت.
// ============================================================================

export const site = {
  // ---- هوية عامة ----
  name: "Acme Services",
  tagline: "We help your business look professional online.",
  logoText: "Acme", // اسم مختصر يظهر في الهيدر والفوتر
  themeColor: "#5f724f", // اللون الأساسي (هيدر/فوتر/أزرار)
  accentColor: "#efe9d7", // لون ثانوي فاتح
  // رابط الموقع الفعلي بعد الاستضافة (من غير / في الآخر) — بيتستخدم في
  // meta tags (og:url, og:image) و public/robots.txt و public/sitemap.xml
  // عند البناء. سيبه placeholder لحد ما يكون عندك الدومين الحقيقي.
  siteUrl: "https://your-domain-here.com",

  // ---- بيانات التواصل ----
  phone: "+20 100 000 0000",
  whatsapp: "201000000000", // أرقام بس من غير + أو مسافات
  email: "hello@example.com",
  address: "Cairo, Egypt",
  social: {
    instagram: "https://instagram.com/example",
    facebook: "https://facebook.com/example",
    tiktok: "https://tiktok.com/@example",
  },

  // ---- التنقل (Header/Footer) ----
  nav: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Gallery", path: "/gallery" },
    { label: "Contact", path: "/contact" },
  ],

  // ---- الصفحة الرئيسية ----
  hero: {
    title: "Grow your business with confidence",
    subtitle:
      "A clean, professional online presence — built to fit whatever you're running: a clinic, an agency, a restaurant, or your own studio.",
    ctaLabel: "Get in Touch",
    ctaPath: "/contact",
    secondaryCtaLabel: "Our Services",
    secondaryCtaPath: "/services",
  },

  // ---- الخدمات (تظهر في الرئيسية وصفحة Services) ----
  services: [
    {
      icon: "sparkle",
      title: "Service One",
      description: "Short description of the first service you offer.",
    },
    {
      icon: "rocket",
      title: "Service Two",
      description: "Short description of the second service you offer.",
    },
    {
      icon: "tools",
      title: "Service Three",
      description: "Short description of the third service you offer.",
    },
    {
      icon: "chat",
      title: "Service Four",
      description: "Short description of the fourth service you offer.",
    },
  ],

  // ---- عن الشركة ----
  about: {
    title: "About Us",
    body: "Write a couple of sentences about who you are, what you do, and why customers should trust you. Keep it short and genuine.",
    stats: [
      { value: "10+", label: "Years Experience" },
      { value: "500+", label: "Happy Clients" },
      { value: "24/7", label: "Support" },
    ],
  },

  // ---- معرض الصور ----
  gallery: [
    { src: "https://placehold.co/600x450/5f724f/ffffff?text=Photo+1", alt: "Gallery photo 1" },
    { src: "https://placehold.co/600x450/5f724f/ffffff?text=Photo+2", alt: "Gallery photo 2" },
    { src: "https://placehold.co/600x450/5f724f/ffffff?text=Photo+3", alt: "Gallery photo 3" },
    { src: "https://placehold.co/600x450/5f724f/ffffff?text=Photo+4", alt: "Gallery photo 4" },
    { src: "https://placehold.co/600x450/5f724f/ffffff?text=Photo+5", alt: "Gallery photo 5" },
    { src: "https://placehold.co/600x450/5f724f/ffffff?text=Photo+6", alt: "Gallery photo 6" },
  ],

  footerNote: "Redefining how you show up online.",
};
