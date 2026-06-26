import React from "react";
import SvgIcon from "./SvgIcon.jsx";

const links = ["Platform", "Signals", "Pricing", "FAQ"];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-armory-primary">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 py-12 md:flex-row lg:px-8">
        <section>
          <h2 className="text-xl font-black text-armory-text">NextGen</h2>
          <p className="mt-3 max-w-md leading-7 text-armory-muted">Advanced automation infrastructure for teams building AI-native operations.</p>
          <div className="mt-5 flex gap-2">
            <a href="#top" className="grid h-10 w-10 place-items-center rounded-md border border-armory-border bg-armory-secondary/36 text-armory-cta transition duration-200 ease-out hover:border-armory-cta" aria-label="Back to top">
              <SvgIcon name="chevron-up-solid" className="h-5 w-5" />
            </a>
            <a href="#top" className="grid h-10 w-10 place-items-center rounded-md border border-armory-border bg-armory-secondary/36 text-armory-muted transition duration-200 ease-out hover:border-armory-cta hover:text-armory-cta" aria-label="NextGen X profile">
              <SvgIcon name="x-mark" className="h-5 w-5" />
            </a>
          </div>
        </section>
        <nav aria-label="Footer navigation">
          <ul className="grid gap-3 sm:grid-cols-4 md:grid-cols-1">
            {links.map((link) => (
              <li key={link}>
                <a className="text-sm font-bold text-armory-muted transition duration-200 ease-out hover:text-armory-cta" href={`#${link.toLowerCase()}`}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="select-none px-5 pb-3 text-center font-display text-[22vw] font-black leading-none tracking-normal text-armory-secondary/42 md:text-[16vw]">
        nextgen
      </p>
    </footer>
  );
}
