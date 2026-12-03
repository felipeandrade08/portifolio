"use client";

import { motion, useReducedMotion } from "motion/react";

/** Barra de linguagens que cresce da esquerda quando aparece na tela. */
export function GrowBar({ parts }: { parts: { name: string; pct: number }[] }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className="mt-5 flex h-2.5 origin-left overflow-hidden rounded-full bg-bg"
      initial={reduce ? false : { clipPath: "inset(0 100% 0 0 round 999px)" }}
      whileInView={{ clipPath: "inset(0 0% 0 0 round 999px)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
    >
      {parts.map((l, i) => (
        <span key={l.name} style={{ width: `${l.pct}%`, opacity: 1 - i * 0.13 }} className="bg-gradient-to-r from-cyan to-blue" />
      ))}
    </motion.div>
  );
}
