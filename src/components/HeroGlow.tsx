"use client";

import { useEffect, useRef } from "react";

/** Brilho suave que acompanha o mouse no fundo do topo da página. */
export function HeroGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--gx", `${e.clientX}px`);
        el.style.setProperty("--gy", `${e.clientY + window.scrollY}px`);
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10"
      style={{
        background:
          "radial-gradient(600px circle at var(--gx, 70%) var(--gy, 30%), rgb(85 216 244 / 0.08), transparent 60%), radial-gradient(800px circle at 85% 10%, rgb(107 140 255 / 0.12), transparent 60%)",
      }}
    />
  );
}
