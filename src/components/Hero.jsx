import { Link } from "react-router-dom";
import { site } from "../site.config.js";

export default function Hero() {
  return (
    <section className="text-white" style={{ backgroundColor: site.themeColor }}>
      <div className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h1 className="text-3xl font-bold leading-tight sm:text-5xl">{site.hero.title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-white/85 sm:text-lg">
          {site.hero.subtitle}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to={site.hero.ctaPath}
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold shadow-sm transition-opacity hover:opacity-90"
            style={{ color: site.themeColor }}
          >
            {site.hero.ctaLabel}
          </Link>
          <Link
            to={site.hero.secondaryCtaPath}
            className="rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            {site.hero.secondaryCtaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
