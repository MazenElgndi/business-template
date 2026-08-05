import { useReveal } from "../hooks/useReveal.js";
import { site } from "../site.config.js";

export default function About() {
  const { ref: statsRef, isRevealed: statsRevealed } = useReveal();

  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="text-3xl font-bold text-ink">{site.about.title}</h1>
      <p className="mt-6 text-base leading-8 text-black/70">{site.about.body}</p>

      <div
        ref={statsRef}
        className={`mt-10 grid grid-cols-3 gap-4 text-center transition-all duration-700 ease-out ${
          statsRevealed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        {site.about.stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-black/5 p-6">
            <div className="text-2xl font-bold" style={{ color: site.themeColor }}>
              {stat.value}
            </div>
            <div className="mt-1 text-xs uppercase tracking-wide text-black/50">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
