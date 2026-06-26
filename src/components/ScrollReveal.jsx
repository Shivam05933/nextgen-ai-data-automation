import React from "react";
import useScrollReveal from "../hooks/useScrollReveal.js";

export default function ScrollReveal({ as: Component = "section", className = "", children, ...props }) {
  const revealRef = useScrollReveal();

  return (
    <Component ref={revealRef} className={`scroll-reveal ${className}`} {...props}>
      {children}
    </Component>
  );
}
