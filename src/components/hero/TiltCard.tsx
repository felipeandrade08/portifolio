"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { ReactNode, PointerEvent } from "react";
import { useIntroDone } from "@/lib/intro";

/** Card que entra virando em 3D e depois inclina acompanhando o mouse. */
export function TiltCard({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ready = useIntroDone();
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [7, -7]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-9, 9]), { stiffness: 150, damping: 18 });
  const glare = useTransform([px, py], ([x, y]: number[]) => `radial-gradient(400px circle at ${x * 100}% ${y * 100}%, rgb(85 216 244 / 0.12), transparent 45%)`);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <div style={{ perspective: 1100 }} className={className}>
      <motion.div
        className="enter-anim"
        initial={reduce ? false : { opacity: 0, rotateY: -28, rotateX: 10, y: 40, scale: 0.94 }}
        animate={ready ? { opacity: 1, rotateY: 0, rotateX: 0, y: 0, scale: 1 } : undefined}
        transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <motion.div
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
          className="relative"
        >
          {children}
          {!reduce && <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl" style={{ background: glare }} />}
        </motion.div>
      </motion.div>
    </div>
  );
}
