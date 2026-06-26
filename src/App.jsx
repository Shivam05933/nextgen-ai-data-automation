import React from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import Features from "./components/Features.jsx";
import Integrations from "./components/Integrations.jsx";
import Pricing from "./components/Pricing.jsx";
import Testimonials from "./components/Testimonials.jsx";
import FAQ from "./components/FAQ.jsx";
import Footer from "./components/Footer.jsx";
import ScrollReveal from "./components/ScrollReveal.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ScrollReveal as="div">
          <Stats />
        </ScrollReveal>
        <ScrollReveal as="div">
          <Features />
        </ScrollReveal>
        <ScrollReveal as="div">
          <Integrations />
        </ScrollReveal>
        <ScrollReveal as="div">
          <Pricing />
        </ScrollReveal>
        <ScrollReveal as="div">
          <Testimonials />
        </ScrollReveal>
        <ScrollReveal as="div">
          <FAQ />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
