"use client";

import { motion, useReducedMotion } from "motion/react";
import { useIntroDone } from "@/lib/intro";

/** Fundo do topo: grade que se desenha, auroras flutuando e um feixe de luz que varre a grade. */
export function HeroBackdrop() {
  const ready = useIntroDone();
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="grid-bg absolute inset-0"
        initial={reduce ? false : { opacity: 0, scale: 1.15 }}
        animate={ready ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
      {!reduce && (
        <>
          <motion.div
            className="absolute inset-x-0 h-40 bg-gradient-to-b from-transparent via-cyan/[0.07] to-transparent"
            initial={{ top: "-20%", opacity: 0 }}
            animate={ready ? { top: ["-20%", "110%"], opacity: [0, 1, 0] } : undefined}
            transition={{ duration: 2.2, delay: 0.2, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-[-10%] left-[55%] size-[520px] rounded-full bg-blue/20 blur-[120px]"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1, x: [0, 60, -30, 0], y: [0, 40, 80, 0] } : undefined}
            transition={{ opacity: { duration: 1.5 }, x: { duration: 18, repeat: Infinity, ease: "easeInOut" }, y: { duration: 18, repeat: Infinity, ease: "easeInOut" } }}
          />
          <motion.div
            className="absolute top-[30%] left-[-10%] size-[420px] rounded-full bg-cyan/10 blur-[110px]"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1, x: [0, 80, 20, 0], y: [0, -40, 30, 0] } : undefined}
            transition={{ opacity: { duration: 1.5, delay: 0.3 }, x: { duration: 22, repeat: Infinity, ease: "easeInOut" }, y: { duration: 22, repeat: Infinity, ease: "easeInOut" } }}
          />
        </>
      )}
    </div>
  );
}
