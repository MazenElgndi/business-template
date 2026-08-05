# Business Site Template

قالب موقع عام (React + Vite + React Router) بيتحول لأي نوع نشاط — عيادة، شركة دعاية، مطعم، بورتفوليو — بتعديل ملف واحد بس، من غير ما تلمس أي صفحة أو كومبوننت.

## التشغيل

```bash
npm install
npm run dev
```

## عايز تحوّله لحاجة تانية؟

عدّل **`src/site.config.js`** بس:

- `name`, `logoText`, `tagline` — هوية الموقع (بتتظهر تلقائيًا في `<title>` والميتا تاجز، مش محتاج تلمس `index.html`)
- `siteUrl` — دومين الموقع بعد الاستضافة، بيتستخدم في `og:url`، `og:image`، و`public/robots.txt`/`sitemap.xml` وقت البناء
- `themeColor` — لون الهيدر/الفوتر/الأزرار الأساسي
- `accentColor` — لون خلفية قسم "من إحنا" في الرئيسية (لون ثانوي فاتح)
- `phone`, `whatsapp`, `email`, `address`, `social` — بيانات التواصل
- `nav` — روابط القايمة (لو مسحت صفحة من `src/pages/` امسح سطرها من هنا وبالعكس؛ نفس الليستة دي بتتستخدم تلقائيًا لتوليد `sitemap.xml`)
- `hero` — عنوان وسطر فرعي وأزرار الصفحة الرئيسية
- `services` — كروت الخدمات (تظهر في الرئيسية وصفحة Services)
- `about` — نص "من إحنا" والأرقام الإحصائية
- `gallery` — صور المعرض (استبدل روابط `placehold.co` بصور حقيقية من `public/`)

كل من `themeColor` و`accentColor` بيتحطوا كمان كـ CSS variables (`--color-theme` / `--color-accent`) عند بدء التطبيق (`src/main.jsx`)، لو حبيت تستخدمهم في CSS مخصص مش بس inline style.

لون النص الأساسي (`ink`) معرّف مرة واحدة في `src/index.css` (`@theme { --color-ink: ... }`) ومستخدم كـ `text-ink` في كل الصفحات — عدّله من مكان واحد بس لو عايز تغيّره.

## اللوجو والفافيكون والصورة الاجتماعية

- `public/favicon.svg` علامة محايدة placeholder — استبدلها بلوجو/أيقونة العميل الحقيقية قبل التسليم.
- **`public/og-image.jpg` (1200×630) مش موجودة — لازم تضيفها بنفسك.** الميتا تاجز (`og:image`/`twitter:image`) بتشاور عليها تلقائيًا، لكن الملف نفسه محتاج صورة حقيقية من غير AI (شعار على خلفية بلون البراند مثلاً)، عشان معاينة اللينك في واتساب/فيسبوك متبقاش مكسورة.

## هيكل الصفحات

`src/pages/`: Home, About, Services, Gallery, Contact — كل صفحة بسيطة وبتقرأ محتواها من `site.config.js`.

## ملاحظات

- الستايل شغال بـ **Tailwind v4 حقيقي عن طريق `@tailwindcss/vite`** (مش CDN) — الإعداد في `vite.config.js` و`src/index.css`، وبيتبني وقت `npm run build` زي أي مشروع production حقيقي.
- **الميتا تاجز (title/description/OG/Twitter) و`robots.txt`/`sitemap.xml` بيتولّدوا أوتوماتيك من `site.config.js`** وقت `npm run dev` أو `npm run build` (`site-meta-plugin.js`) — عدّل `site.config.js` بس، مش `index.html`.
- التنقل بين الصفحات بيرجّع لأعلى الصفحة تلقائيًا (`src/components/ScrollToTop.jsx`).
- **تبديل اللغة (عربي/إنجليزي)** جاهز من الهيدر (`src/context/LanguageContext.jsx`) — بيفتكر اختيار الزائر (`localStorage`) وبيقلب `dir`/`lang` بتوع الصفحة صح. بيترجم عناصر الواجهة الثابتة بس (الناف، الأزرار، الفورم — `src/i18n/translations.js`)، **مش** محتوى `site.config.js` نفسه (العنوان الرئيسي، الخدمات، نبذة عننا)، لأن ده بيتغيّر لكل عميل وأصلًا ممكن يتكتب بأي لغة من الأول. لو عميل معين محتاج المحتوى نفسه (مش بس الواجهة) بلغتين، ده قرار أكبر من حاجة القالب يفترضها لوحده.
- **ظهور تدريجي عند التمرير** على السكاشن الرئيسية (`src/hooks/useReveal.js`) — بيحترم `prefers-reduced-motion`: لو مفعّلة من نظام التشغيل، المحتوى بيظهر فورًا من غير أنيميشن خالص.
- لو عايز تضيف صفحة جديدة: اعمل ملف في `src/pages/`، ضيف `<Route>` ليه في `src/App.jsx` **قبل** سطر `<Route path="*">` (لازم يفضل آخر واحد، وإلا هياخد كل المسارات)، وضيف رابطها في `nav` بتاع `site.config.js`.
- `.gitignore` جاهز (`node_modules`, `dist`, `.env`).
- مبني على **React 19** و**React Router v7** (أحدث إصدار مستقر وقت التسليم).
- **`SECURITY-NOTES.md`** فيه حالة `npm audit` الحالية وأي ثغرة معروفة ومتسيبة عمدًا مع السبب — راجعه قبل أي تسليم لعميل، وحدّثه لو الحالة اتغيّرت.
- **فورم التواصل الحقيقي** في صفحة Contact متصل بـ `backend-template` عن طريق `VITE_CONTACT_API_URL` (شوف `.env.example` و`FRONTEND-INTEGRATION.md`). من غيرها، الصفحة بتوضح للزائر إن الفورم مش متفعّل لسه بدل ما تفشل بصمت.
- **صفحة 404** (`src/pages/NotFound.jsx`) بتتفعّل لأي مسار مش موجود، وملفات إعادة التوجيه لأشهر الاستضافات (`public/_redirects` لـ Netlify، `vercel.json` لـ Vercel، `public/.htaccess` لـ Apache) موجودة عشان تحديث الصفحة (F5) على أي رابط غير الرئيسية يشتغل صح بعد النشر — من غيرها هتظهر 404 من السيرفر نفسه بدل موقعك.
- **أيقونات الخدمات SVG حقيقية** (`src/components/icons.jsx`) بدل إيموجي — لإضافة أيقونة جديدة، زوّد فانكشن على نفس الشكل وسجّلها في الـ `icons` map، وارجع لمفتاحها من `site.config.js`.
- `npm run lint` و`npm run format` جاهزين (ESLint + Prettier، بما فيه `eslint-plugin-jsx-a11y` لفحص مشاكل الوصولية) — شغّلهم قبل أي تسليم للعميل، المفروض يرجعوا نضاف.
- `npm test` (Vitest) بيغطي البنية التحتية المشتركة (`ScrollToTop`, `site-meta-plugin.js`, `LanguageContext`, `useReveal`)، بالإضافة لاختبار end-to-end واحد (`App.test.jsx`) بيشغّل الـ App كامل ويتأكد إن تبديل اللغة شغال بالفعل مش بس كل جزء لوحده — مش محتوى الصفحات نفسه، لأنه بيتغيّر لكل عميل.
- **متابعة الاعتماديات بعد التسليم:** Dependabot بيفتح PR أسبوعي لأي تحديث (`.github/dependabot.yml`)، ومفروض تتراجع خلال أسبوع من ظهورها — كل CI pipeline (`.github/workflows/ci.yml`) بيشغّل `npm audit`/`audit-ci` على كل PR فبيتوقف تلقائي لو فيه ثغرة جديدة عالية الخطورة. بالإضافة لكده، `npm audit` لازم يتعاد تشغيله و`SECURITY-NOTES.md` يتحدّث مرة على الأقل مع كل تسليم جديد لنفس العميل، مش بس أول مرة.
