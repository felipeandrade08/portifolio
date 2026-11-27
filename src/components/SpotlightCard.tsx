"use client";

import type { HTMLAttributes, MouseEvent } from "react";

/** Card com brilho que acompanha o cursor. */
export function SpotlightCard({ className = "", children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  }
  return (
    <div onMouseMove={onMove} className={`spotlight ${className}`} {...rest}>
      {children}
    </div>
  );
}
