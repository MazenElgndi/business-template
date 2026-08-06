import Hero from "../components/Hero.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { t } from "../i18n/translations.js";
import { site } from "../site.config.js";

export default function Home() {
  const { lang } = useLanguage();
  const { ref: servicesRef, isRevealed: servicesRevealed } = useReveal();
  const { ref: aboutRef, isRevealed: aboutRevealed } = useReveal();

  return (
    <>
      <Hero />

      <section
        ref={servicesRef}
        className={`mx-auto max-w-6xl px-6 py-20 transition-all duration-700 ease-out ${
          servicesRevealed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <h2 className="text-center text-2xl font-bold text-ink sm:text-3xl">
          {t(lang, "home.whatWeOffer", "What We Offer")}
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {site.services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </section>

      <section
        ref={aboutRef}
        className={`py-20 transition-all duration-700 ease-out ${
          aboutRevealed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
        style={{ backgroundColor: site.accentColor }}
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">{site.about.title}</h2>
            <p className="mt-4 text-black/70">{site.about.body}</p>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            {site.about.stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="text-2xl font-bold" style={{ color: site.themeColor }}>
                  {stat.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wide text-black/60">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
