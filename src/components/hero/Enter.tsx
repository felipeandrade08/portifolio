"use client";

import { motion, useReducedMotion, type TargetAndTransition } from "motion/react";
import type { ReactNode } from "react";
import { useIntroDone } from "@/lib/intro";

const variants: Record<string, TargetAndTransition> = {
  up: { opacity: 0, y: 28 },
  blur: { opacity: 0, y: 16 },
  scale: { opacity: 0, scale: 0.92 },
};

/** Entra quando a intro termina, com atraso opcional. Usado só no topo da página. */
export function Enter({
  children,
  delay = 0,
  from = "up",
  className,
}: {
  children: ReactNode;
  delay?: number;
  from?: keyof typeof variants;
  className?: string;
}) {
  const ready = useIntroDone();
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`enter-anim ${className ?? ""}`}
      initial={reduce ? false : variants[from]}
      animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
