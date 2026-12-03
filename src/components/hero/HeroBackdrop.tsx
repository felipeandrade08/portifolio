"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { useIntroDone } from "@/lib/intro";

/**
 * Fundo do topo: grade que aparece, feixe de luz que varre a grade e luzes azuis.
 * As luzes são gradientes (sem filter: blur, que pesa muito no Safari do iPhone)
 * e só se movem no computador.
 */
export function HeroBackdrop() {
  const ready = useIntroDone();
  const reduce = useReducedMotion();
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(pointer: fine)");
    const set = () => setDesktop(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  const moving = desktop && !reduce;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="grid-bg absolute inset-0"
        initial={reduce ? false : { opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 1.2 }}
      />
      {moving && (
        <motion.div
          className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-transparent via-cyan/[0.07] to-transparent"
          initial={{ y: "-100%", opacity: 0 }}
          animate={ready ? { y: ["-100%", "700%"], opacity: [0, 1, 0] } : undefined}
          transition={{ duration: 2.2, delay: 0.2, ease: "easeInOut" }}
        />
      )}
      <motion.div
        className="absolute top-[-25%] left-[40%] size-[900px] rounded-full bg-[radial-gradient(circle,rgb(107_140_255/0.18),transparent_65%)]"
        initial={reduce ? false : { opacity: 0 }}
        animate={ready ? (moving ? { opacity: 1, x: [0, 60, -30, 0], y: [0, 40, 80, 0] } : { opacity: 1 }) : undefined}
        transition={{ opacity: { duration: 1.2 }, x: { duration: 18, repeat: Infinity, ease: "easeInOut" }, y: { duration: 18, repeat: Infinity, ease: "easeInOut" } }}
      />
      <motion.div
        className="absolute top-[15%] left-[-25%] size-[760px] rounded-full bg-[radial-gradient(circle,rgb(85_216_244/0.09),transparent_65%)]"
        initial={reduce ? false : { opacity: 0 }}
        animate={ready ? (moving ? { opacity: 1, x: [0, 80, 20, 0], y: [0, -40, 30, 0] } : { opacity: 1 }) : undefined}
        transition={{ opacity: { duration: 1.2, delay: 0.2 }, x: { duration: 22, repeat: Infinity, ease: "easeInOut" }, y: { duration: 22, repeat: Infinity, ease: "easeInOut" } }}
      />
    </div>
  );
}
