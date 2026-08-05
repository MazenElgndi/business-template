import { icons } from "./icons.jsx";

export default function ServiceCard({ icon, title, description }) {
  const Icon = icons[icon];
  return (
    <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div
        className="flex h-12 w-12 items-center justify-center rounded-full bg-black/5 text-ink"
        aria-hidden="true"
      >
        {Icon && <Icon className="h-6 w-6" />}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-black/60">{description}</p>
    </div>
  );
}
