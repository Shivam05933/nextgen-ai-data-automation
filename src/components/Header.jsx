import React from "react";
import SvgIcon from "./SvgIcon.jsx";

const navItems = ["Platform", "Signals", "Pricing", "FAQ"];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-armory-border bg-armory-primary/88 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8" aria-label="Primary navigation">
        <a href="#top" className="flex items-center gap-3" aria-label="NextGen home">
          <span className="grid h-9 w-9 place-items-center rounded border border-armory-border bg-armory-secondary text-sm font-black text-armory-cta shadow-glow">
            <SvgIcon name="cube-16-solid" className="h-4 w-4" />
          </span>
          <span className="font-display text-lg font-semibold tracking-wide text-armory-text">NextGen</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <li key={item}>
              <a
                className="text-sm font-medium text-armory-muted transition-colors duration-200 ease-out hover:text-armory-text"
                href={`#${item.toLowerCase()}`}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#faq"
          className="hidden h-10 w-10 place-items-center rounded-md border border-armory-border bg-armory-secondary/36 text-armory-muted transition duration-200 ease-out hover:border-armory-cta/70 hover:text-armory-cta lg:grid"
          aria-label="Search inquiries"
        >
          <SvgIcon name="search" className="h-4 w-4" />
        </a>
        <a
          href="#pricing"
          className="inline-flex items-center gap-2 rounded-md bg-armory-cta px-4 py-2 text-sm font-bold text-armory-primary transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-armory-accent focus:outline-none focus:ring-2 focus:ring-armory-cta focus:ring-offset-2 focus:ring-offset-armory-primary"
        >
          Build a Workflow
          <SvgIcon name="arrow-trending-up" className="h-4 w-4" />
        </a>
      </nav>
    </header>
  );
}
