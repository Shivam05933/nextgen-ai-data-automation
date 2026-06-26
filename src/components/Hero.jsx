import React from "react";
import SvgIcon from "./SvgIcon.jsx";

const partners = ["Aetna", "Cigna", "Anthem", "Aetna", "Cigna", "Anthem", "Aetna", "Cigna", "Anthem", "Aetna", "Cigna", "Anthem"];
const nodes = ["CRM", "HL7", "S3", "Vector DB", "LLM", "BI"];
const nodeIcons = ["link", "arrow-path", "cube-16-solid", "chart-pie", "cog-8-tooth", "arrow-trending-up"];

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-armory-border">
      <div className="absolute inset-0 -z-10 bg-premium-grid bg-[length:46px_46px] opacity-70" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(255,200,1,0.12),transparent_34rem)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-12 pt-20 md:pt-28 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <article className="entry-rise max-w-4xl">
          <p className="mb-5 inline-flex rounded border border-armory-border bg-armory-secondary/42 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-armory-cta">
            AI data automation for exacting teams
          </p>
          <h1 className="font-display text-5xl font-black leading-[0.92] text-armory-text sm:text-6xl lg:text-8xl">
            Power your future with AI
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-armory-muted">
            NextGen turns fragmented enterprise data into governed, self-healing automation pipelines that ship decisions at machine speed.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#pricing"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-armory-cta px-6 py-3 text-center text-sm font-black text-armory-primary transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-armory-accent"
            >
              Start building
              <SvgIcon name="chevron-right" className="h-4 w-4" />
            </a>
            <a
              href="#platform"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-armory-border bg-armory-secondary/34 px-6 py-3 text-center text-sm font-bold text-armory-text transition duration-200 ease-out hover:border-armory-accent/80 hover:bg-armory-secondary/60"
            >
              Explore platform
              <SvgIcon name="chevron-down" className="h-4 w-4 text-armory-cta" />
            </a>
          </div>
        </article>

        <aside className="entry-rise rounded-lg border border-armory-border bg-armory-secondary/40 p-4 shadow-premium backdrop-blur" aria-label="Interactive tech stack canvas">
          <section className="relative min-h-[390px] overflow-hidden rounded-md border border-armory-border bg-armory-primary/70 p-5">
            <div className="absolute inset-x-8 top-1/2 h-px bg-gradient-to-r from-transparent via-armory-accent to-transparent" />
            <div className="absolute inset-y-8 left-1/2 w-px bg-gradient-to-b from-transparent via-armory-cta to-transparent" />
            <div className="grid h-full min-h-[340px] grid-cols-2 gap-4 sm:grid-cols-3">
              {nodes.map((node, index) => (
                <button
                  key={node}
                  className="group relative rounded-md border border-armory-border bg-armory-secondary/54 p-4 text-left transition duration-200 ease-out hover:-translate-y-1 hover:border-armory-cta/70 hover:shadow-glow"
                  style={{ animationDelay: `${index * 45}ms` }}
                >
                  <span className="mb-8 grid h-8 w-8 place-items-center rounded border border-armory-border bg-armory-primary text-armory-cta shadow-[0_0_18px_rgba(255,200,1,0.28)]">
                    <SvgIcon name={nodeIcons[index]} className="h-4 w-4" />
                  </span>
                  <span className="block text-sm font-bold text-armory-text">{node}</span>
                  <span className="mt-2 block text-xs text-armory-muted">live binding</span>
                </button>
              ))}
            </div>
          </section>
        </aside>
      </div>
      <div className="border-y border-armory-border bg-armory-secondary/22 py-4" aria-label="Partner logos">
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
          {partners.map((partner, index) => (
            <span key={`${partner}-${index}`} className="text-sm font-black uppercase tracking-[0.28em] text-armory-muted/78">
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
