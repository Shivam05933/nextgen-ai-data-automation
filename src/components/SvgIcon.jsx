import React from "react";

export default function SvgIcon({ name, label = "", className = "h-5 w-5" }) {
  return (
    <span
      aria-hidden={label ? undefined : true}
      aria-label={label || undefined}
      role={label ? "img" : undefined}
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        WebkitMask: `url('/icons/${name}.svg') center / contain no-repeat`,
        mask: `url('/icons/${name}.svg') center / contain no-repeat`
      }}
    />
  );
}
