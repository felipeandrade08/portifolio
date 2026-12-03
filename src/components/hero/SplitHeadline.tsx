"use client";

import { motion, useReducedMotion } from "motion/react";
import { useIntroDone } from "@/lib/intro";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Título do hero: a 1ª linha entra letra por letra, a 2ª é revelada da esquerda para a direita com brilho. */
export function SplitHeadline({ line1, line2 }: { line1: string; line2: string }) {
  const ready = useIntroDone();
  const reduce = useReducedMotion();
  const words = line1.split(" ");
  let n = 0;

  return (
    <h1
      aria-label={`${line1} ${line2}`}
      className="mt-6 text-[clamp(2.4rem,4.4vw,3.2rem)] leading-[1.05] font-extrabold tracking-[-0.04em]"
    >
      <span aria-hidden className="block">
        {words.map((w, wi) => (
          <span key={wi} className={`inline-block whitespace-nowrap ${wi < words.length - 1 ? "mr-[0.25em]" : ""}`}>
            {[...w].map((ch, ci) => {
              const i = n++;
              return (
                <span key={ci} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={reduce ? false : { y: "110%", rotate: 8, opacity: 0 }}
                    animate={ready ? { y: "0%", rotate: 0, opacity: 1 } : undefined}
                    transition={{ duration: 0.7, delay: 0.05 + i * 0.018, ease: EASE }}
                  >
                    {ch}
                  </motion.span>
                </span>
              );
            })}
          </span>
        ))}
      </span>
      <span aria-hidden className="relative block">
        <motion.span
          className="block text-gradient"
          initial={reduce ? false : { clipPath: "inset(0 100% 0 0)", filter: "blur(6px)" }}
          animate={ready ? { clipPath: "inset(0 0% 0 0)", filter: "blur(0px)" } : undefined}
          transition={{ duration: 0.8, delay: 0.15 + n * 0.018, ease: [0.65, 0, 0.35, 1] }}
        >
          {/* espaço fixo antes da última palavra para ela não ficar sozinha na linha */}
          {line2.replace(/ (\S+)$/, "\u00a0$1")}
        </motion.span>
        {/* Feixe de luz que corre junto com a revelação */}
        {!reduce && (
          <motion.span
            className="pointer-events-none absolute top-0 bottom-0 w-12 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan/50 to-transparent blur-md"
            initial={{ left: "0%", opacity: 0 }}
            animate={ready ? { left: ["0%", "100%"], opacity: [0, 1, 0] } : undefined}
            transition={{ duration: 0.8, delay: 0.15 + n * 0.018, ease: [0.65, 0, 0.35, 1] }}
          />
        )}
      </span>
    </h1>
  );
}
