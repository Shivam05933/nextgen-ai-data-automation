import React from "react";
import SvgIcon from "./SvgIcon.jsx";

const stats = [
  { value: "11ms", label: "average latency", icon: "arrow-trending-up", path: "M4 44 C 32 18, 54 18, 82 38 S 136 54, 166 16" },
  { value: "9x", label: "manual speed", icon: "arrow-path", path: "M4 48 C 24 46, 34 22, 56 28 S 88 52, 112 30 S 144 6, 166 22" },
  { value: "97%", label: "uptime", icon: "chart-pie", path: "M4 34 C 34 14, 56 46, 84 28 S 126 14, 166 18" }
];

export default function Stats() {
  return (
    <section className="border-b border-armory-border bg-armory-primary py-18">
      <div className="mx-auto grid max-w-7xl gap-4 px-5 py-16 md:grid-cols-3 lg:px-8">
        {stats.map((stat) => (
          <article key={stat.label} className="rounded-lg border border-armory-border bg-armory-secondary/38 p-6 shadow-premium">
            <span className="mb-5 grid h-11 w-11 place-items-center rounded border border-armory-border bg-armory-primary text-armory-cta">
              <SvgIcon name={stat.icon} className="h-5 w-5" />
            </span>
            <strong className="block text-4xl font-black text-armory-text">{stat.value}</strong>
            <span className="mt-2 block text-sm font-medium text-armory-muted">{stat.label}</span>
            <svg className="mt-8 h-20 w-full" viewBox="0 0 170 64" role="img" aria-label={`${stat.value} ${stat.label} trend`}>
              <path d={stat.path} fill="none" stroke="url(#waveGradient)" strokeWidth="4" strokeLinecap="round" className="wave-path" />
              <defs>
                <linearGradient id="waveGradient" x1="0" x2="170" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFC801" />
                  <stop offset="1" stopColor="#FF9932" />
                </linearGradient>
              </defs>
            </svg>
          </article>
        ))}
      </div>
    </section>
  );
}
