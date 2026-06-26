import React, { useEffect, useRef } from "react";

export default function SpotlightGrid({
  as: Component = "div",
  cardSelector = "[data-spotlight-card]",
  className = "",
  children,
  onPointerMove,
  ...props
}) {
  const frameRef = useRef(0);
  const eventRef = useRef(null);

  const updateSpotlight = (event) => {
    eventRef.current = event;
    onPointerMove?.(event);

    if (frameRef.current) return;
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0;
      const latestEvent = eventRef.current;
      const container = latestEvent?.currentTarget;
      if (!container) return;

      container.querySelectorAll(cardSelector).forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${latestEvent.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${latestEvent.clientY - rect.top}px`);
      });
    });
  };

  useEffect(() => {
    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <Component className={className} onPointerMove={updateSpotlight} {...props}>
      {children}
    </Component>
  );
}
