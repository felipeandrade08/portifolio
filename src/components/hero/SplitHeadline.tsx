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
                    className="enter-anim inline-block"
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
      <span aria-hidden className="block">
        {/* 2ª linha: palavras sobem; só transform e opacidade (leve no iPhone) */}
        {line2.replace(/ (\S+)$/, "\u00a0$1").split(" ").map((w, i, arr) => (
          <span key={i} className={`inline-block overflow-hidden pb-[0.08em] align-bottom ${i < arr.length - 1 ? "mr-[0.25em]" : ""}`}>
            <motion.span
              className="enter-anim text-gradient inline-block"
              initial={reduce ? false : { y: "110%", opacity: 0 }}
              animate={ready ? { y: "0%", opacity: 1 } : undefined}
              transition={{ duration: 0.7, delay: 0.15 + n * 0.018 + i * 0.07, ease: EASE }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </span>
    </h1>
  );
}
