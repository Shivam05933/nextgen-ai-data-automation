import React from "react";
import SvgIcon from "./SvgIcon.jsx";

const testimonials = [
  ["Nadia", "NextGen gave our operations team the confidence to automate the workflows we used to protect manually."],
  ["Elliot", "The vector sync layer removed an entire class of brittle handoffs from our support intelligence stack."],
  ["Priya", "We shipped regulated automations faster because governance was built into the flow instead of bolted on."],
  ["Marco", "Latency stayed low even when our ingestion volume spiked during the quarter close."]
];

export default function Testimonials() {
  return (
    <section className="border-b border-armory-border bg-armory-primary py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-armory-accent">Trusted by the pioneers</p>
            <h2 className="mt-4 text-4xl font-black text-armory-text md:text-5xl">Teams moving first need systems that keep up.</h2>
          </div>
          <div className="flex gap-2" aria-label="Testimonial navigation controls">
            <button className="grid h-10 w-10 place-items-center rounded-md border border-armory-border bg-armory-secondary/36 text-armory-muted transition duration-200 ease-out hover:border-armory-cta hover:text-armory-cta" aria-label="Previous testimonial">
              <SvgIcon name="chevron-left" className="h-5 w-5" />
            </button>
            <button className="grid h-10 w-10 place-items-center rounded-md border border-armory-border bg-armory-secondary/36 text-armory-muted transition duration-200 ease-out hover:border-armory-cta hover:text-armory-cta" aria-label="Next testimonial">
              <SvgIcon name="chevron-right" className="h-5 w-5" />
            </button>
          </div>
        </header>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map(([name, quote]) => (
            <article key={name} className="rounded-lg border border-armory-border bg-armory-secondary/34 p-5">
              <p className="text-armory-cta" aria-label="5 star rating">★★★★★</p>
              <blockquote className="mt-5 leading-7 text-armory-muted">"{quote}"</blockquote>
              <p className="mt-8 font-black text-armory-text">{name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
