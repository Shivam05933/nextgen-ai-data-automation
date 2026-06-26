import React, { useEffect, useRef, useState } from "react";
import SvgIcon from "./SvgIcon.jsx";
import SpotlightGrid from "./SpotlightGrid.jsx";

const features = [
  {
    title: "Neural Data Ingestion",
    body: "Schema-aware collectors classify, normalize, and enrich streams before they touch your warehouse.",
    metric: "42 sources",
    icon: "link-solid"
  },
  {
    title: "Real-time Vector Sync",
    body: "Embeddings, document deltas, and metadata stay aligned across retrieval, analytics, and agent memory.",
    metric: "4.8m ops/hr",
    icon: "cog-8-tooth"
  },
  {
    title: "Autonomous Refinement",
    body: "NextGen observes failures, creates remediation plans, and ships approved workflow patches.",
    metric: "71% fewer handoffs",
    icon: "arrow-path"
  }
];

export default function Features() {
  const [openIndex, setOpenIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const lastModeRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const syncMode = () => {
      const nextMode = media.matches ? "mobile" : "desktop";
      if (lastModeRef.current === "desktop" && nextMode === "mobile") {
        setOpenIndex(activeIndexRef.current);
      }
      lastModeRef.current = nextMode;
    };

    syncMode();
    media.addEventListener("change", syncMode);
    return () => media.removeEventListener("change", syncMode);
  }, []);

  const setActive = (index) => {
    activeIndexRef.current = index;
  };

  const trackPointer = (event) => {
    const card = event.target.closest("[data-feature-index]");
    if (card) activeIndexRef.current = Number(card.dataset.featureIndex);
  };

  return (
    <section id="platform" className="border-b border-armory-border bg-armory-primary py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <header className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-armory-accent">Feature showcase</p>
          <h2 className="mt-4 text-4xl font-black text-armory-text md:text-6xl">A command layer for automated data work.</h2>
        </header>

        <SpotlightGrid className="mt-10 hidden grid-cols-6 gap-4 md:grid" onPointerMove={trackPointer}>
          {features.map((feature, index) => (
            <article
              key={feature.title}
              data-feature-index={index}
              data-spotlight-card
              onMouseEnter={() => setActive(index)}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              tabIndex={0}
              className={`spotlight-card group min-h-[330px] rounded-lg border border-armory-border bg-armory-secondary/42 p-6 shadow-premium transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-[1.015] hover:border-armory-cta/70 ${
                index === 0 ? "col-span-3" : index === 1 ? "col-span-3" : "col-span-6"
              }`}
            >
              <span className="flex items-center gap-3 text-sm font-black text-armory-cta">
                <SvgIcon name={feature.icon} className="h-5 w-5" />
                {feature.metric}
              </span>
              <h3 className="mt-8 text-2xl font-black text-armory-text">{feature.title}</h3>
              <p className="mt-4 max-w-2xl leading-7 text-armory-muted">{feature.body}</p>
              <div className="mt-10 h-24 rounded-md border border-armory-border bg-premium-grid bg-[length:18px_18px] opacity-90 transition duration-200 ease-out group-hover:border-armory-accent/80" />
            </article>
          ))}
        </SpotlightGrid>

        <div className="mt-10 space-y-3 md:hidden">
          {features.map((feature, index) => {
            const isOpen = openIndex === index;
            return (
              <article key={feature.title} className="rounded-lg border border-armory-border bg-armory-secondary/42">
                <button
                  id={`feature-trigger-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={`feature-panel-${index}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  onClick={() => {
                    activeIndexRef.current = index;
                    setOpenIndex(index);
                  }}
                >
                  <span className="font-bold text-armory-text">{feature.title}</span>
                  <SvgIcon name={isOpen ? "chevron-up" : "chevron-down"} className="h-5 w-5 text-armory-cta" />
                </button>
                <section
                  id={`feature-panel-${index}`}
                  aria-labelledby={`feature-trigger-${index}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 leading-7 text-armory-muted">{feature.body}</p>
                  </div>
                </section>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
