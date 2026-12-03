"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Anel que segue o mouse e cresce sobre links e botões.
 * Só aparece com mouse (não em toque) e some para quem prefere menos movimento.
 */
export function CustomCursor() {
  const [on, setOn] = useState(false);
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    const fine = matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setOn(true);
      setHover(!!(e.target as Element)?.closest?.("a, button, [role=tab], input, textarea, select, label"));
    };
    const leave = () => setOn(false);
    const d = () => setDown(true);
    const u = () => setDown(false);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", d);
    window.addEventListener("pointerup", u);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", d);
      window.removeEventListener("pointerup", u);
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] -mt-5 -ml-5 size-10 rounded-full border border-cyan/60"
        style={{ x: sx, y: sy }}
        animate={{ opacity: on ? 1 : 0, scale: down ? 0.7 : hover ? 1.6 : 1, backgroundColor: hover ? "rgb(85 216 244 / 0.08)" : "rgb(85 216 244 / 0)" }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] -mt-[3px] -ml-[3px] size-1.5 rounded-full bg-cyan"
        style={{ x, y }}
        animate={{ opacity: on && !hover ? 1 : 0 }}
      />
    </>
  );
}
