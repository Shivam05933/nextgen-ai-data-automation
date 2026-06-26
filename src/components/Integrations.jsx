import React from "react";
import SvgIcon from "./SvgIcon.jsx";

const integrations = ["AWS", "Slack", "GitHub", "Snowflake", "Salesforce", "Databricks", "HubSpot", "Postgres"];

export default function Integrations() {
  return (
    <section id="signals" className="border-b border-armory-border bg-armory-primary py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <header className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-armory-accent">Integrations</p>
            <h2 className="mt-4 text-4xl font-black text-armory-text md:text-5xl">Compatible with the stack you already trust.</h2>
          </div>
          <p className="max-w-md leading-7 text-armory-muted">Connect event streams, support queues, repositories, warehouses, and team surfaces without brittle middleware.</p>
        </header>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {integrations.map((name) => (
            <article key={name} className="group rounded-lg border border-armory-border bg-armory-secondary/34 p-5 transition duration-200 ease-out hover:-translate-y-1 hover:border-armory-cta/70 hover:bg-armory-secondary/58">
              <span className="grid h-12 w-12 place-items-center rounded border border-armory-border bg-armory-primary text-sm font-black text-armory-cta">
                <SvgIcon name="link" className="h-5 w-5" />
              </span>
              <h3 className="mt-8 flex items-center justify-between gap-3 text-xl font-black text-armory-text">
                {name}
                <SvgIcon name="chevron-right" className="h-4 w-4 text-armory-muted transition duration-200 ease-out group-hover:text-armory-cta" />
              </h3>
              <p className="mt-2 text-sm leading-6 text-armory-muted">Native connector with policy mapping and live state checks.</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
