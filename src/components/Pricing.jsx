import React, { useEffect, useRef } from "react";
import SvgIcon from "./SvgIcon.jsx";
import SpotlightGrid from "./SpotlightGrid.jsx";

const plans = [
  { name: "Starter", baseUsd: 99, description: "For focused teams proving high-value automations.", features: ["5 workflows", "10k operations", "Email support"] },
  { name: "Pro", baseUsd: 299, description: "For operators scaling AI workflows across departments.", features: ["40 workflows", "1m operations", "Priority support"] },
  { name: "Enterprise", baseUsd: 899, description: "For regulated teams with advanced governance needs.", features: ["Unlimited workflows", "Custom volume", "Dedicated architect"] }
];

const currency = {
  USD: { symbol: "$", rate: 1, locale: "en-US" },
  INR: { symbol: "₹", rate: 83.4, locale: "en-IN" },
  EUR: { symbol: "€", rate: 0.92, locale: "de-DE" }
};

function formatPrice(baseUsd, period, code) {
  const multiplier = period === "annual" ? 0.8 : 1;
  const amount = Math.round(baseUsd * multiplier * currency[code].rate);
  return new Intl.NumberFormat(currency[code].locale, {
    style: "currency",
    currency: code,
    maximumFractionDigits: 0
  }).format(amount);
}

export default function Pricing() {
  const priceRefs = useRef([]);
  const periodRef = useRef("monthly");
  const currencyRef = useRef("USD");
  const thumbRef = useRef(null);
  const monthlyRef = useRef(null);
  const annualRef = useRef(null);

  const paintPrices = () => {
    priceRefs.current.forEach((node, index) => {
      if (node) node.innerText = formatPrice(plans[index].baseUsd, periodRef.current, currencyRef.current);
    });
    if (thumbRef.current) thumbRef.current.style.transform = periodRef.current === "annual" ? "translateX(100%)" : "translateX(0)";
    if (monthlyRef.current) monthlyRef.current.dataset.active = String(periodRef.current === "monthly");
    if (annualRef.current) annualRef.current.dataset.active = String(periodRef.current === "annual");
  };

  useEffect(() => {
    paintPrices();
  }, []);

  const setPeriod = (period) => {
    periodRef.current = period;
    paintPrices();
  };

  const setCurrency = (event) => {
    currencyRef.current = event.target.value;
    paintPrices();
  };

  return (
    <section id="pricing" className="border-b border-armory-border bg-armory-primary py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-armory-accent">Pricing matrix</p>
            <h2 className="mt-4 text-4xl font-black text-armory-text md:text-5xl">Choose the automation capacity you need.</h2>
          </div>
          <fieldset className="flex flex-wrap items-center gap-3" aria-label="Pricing controls">
            <legend className="sr-only">Billing and currency</legend>
            <span className="relative grid w-56 grid-cols-2 rounded-md border border-armory-border bg-armory-secondary/42 p-1">
              <span ref={thumbRef} className="absolute left-1 top-1 h-[calc(100%-0.5rem)] w-[calc(50%-0.25rem)] rounded bg-armory-cta transition-transform duration-200 ease-out" />
              <button ref={monthlyRef} type="button" onClick={() => setPeriod("monthly")} className="relative z-10 rounded px-3 py-2 text-sm font-black text-armory-muted data-[active=true]:text-armory-primary">
                Monthly
              </button>
              <button ref={annualRef} type="button" onClick={() => setPeriod("annual")} className="relative z-10 rounded px-3 py-2 text-sm font-black text-armory-muted data-[active=true]:text-armory-primary">
                Annual
              </button>
            </span>
            <label className="sr-only" htmlFor="currency">Currency</label>
            <span className="relative inline-flex items-center">
              <select id="currency" onChange={setCurrency} defaultValue="USD" className="appearance-none rounded-md border border-armory-border bg-armory-secondary py-3 pl-4 pr-10 text-sm font-bold text-armory-text outline-none transition duration-200 ease-out hover:border-armory-cta">
                <option value="USD">USD</option>
                <option value="INR">INR</option>
                <option value="EUR">EUR</option>
              </select>
              <SvgIcon name="chevron-down" className="pointer-events-none absolute right-3 h-4 w-4 text-armory-cta" />
            </span>
          </fieldset>
        </header>

        <SpotlightGrid className="mt-10 grid gap-4 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <article key={plan.name} data-spotlight-card className="spotlight-card rounded-lg border border-armory-border bg-armory-secondary/40 p-6 shadow-premium">
              <h3 className="text-2xl font-black text-armory-text">{plan.name}</h3>
              <p className="mt-3 min-h-14 leading-7 text-armory-muted">{plan.description}</p>
              <p className="mt-8">
                <span ref={(node) => (priceRefs.current[index] = node)} className="text-5xl font-black text-armory-text" aria-live="polite" />
                <span className="text-armory-muted"> /mo</span>
              </p>
              <button className="mt-8 w-full rounded-md bg-armory-cta px-5 py-3 text-sm font-black text-armory-primary transition duration-200 ease-out hover:bg-armory-accent">
                <span className="inline-flex items-center justify-center gap-2">
                  Select {plan.name}
                  <SvgIcon name="chevron-right" className="h-4 w-4" />
                </span>
              </button>
              <ul className="mt-7 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-armory-muted">
                    <SvgIcon name="chevron-up-solid" className="mt-0.5 h-4 w-4 text-armory-cta" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </SpotlightGrid>
      </div>
    </section>
  );
}
