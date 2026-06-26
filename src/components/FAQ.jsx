import React, { useState } from "react";
import SvgIcon from "./SvgIcon.jsx";

const faqs = [
  ["How does NextGen protect data?", "Policies, audit trails, and scoped execution are applied before automations can read or write production data."],
  ["Can it connect to existing tools?", "Yes. NextGen supports warehouse, collaboration, repository, and application connectors with governed credentials."],
  ["Do annual plans include a discount?", "Yes. The pricing matrix applies a 20% annual discount without re-rendering the page shell."],
  ["Is deployment managed or private?", "Teams can start managed and move to private networking or dedicated enterprise environments as needed."]
];

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="border-b border-armory-border bg-armory-primary py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <header>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-armory-accent">Common inquiries</p>
          <h2 className="mt-4 text-4xl font-black text-armory-text md:text-5xl">Answers for security, scale, and rollout.</h2>
        </header>
        <div className="space-y-3">
          {faqs.map(([question, answer], index) => {
            const isOpen = active === index;
            return (
              <article key={question} className="rounded-lg border border-armory-border bg-armory-secondary/36">
                <button
                  id={`faq-trigger-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => setActive(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left font-black text-armory-text"
                >
                  {question}
                  <SvgIcon name={isOpen ? "chevron-up" : "chevron-down"} className="h-5 w-5 text-armory-cta" />
                </button>
                <section
                  id={`faq-panel-${index}`}
                  aria-labelledby={`faq-trigger-${index}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 leading-7 text-armory-muted">{answer}</p>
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
