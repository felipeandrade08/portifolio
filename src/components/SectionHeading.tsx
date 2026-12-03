"use client";

import { motion, useReducedMotion } from "motion/react";
import { ScrambleText } from "./fx/ScrambleText";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Título de seção: número que decodifica, linha que se desenha e palavras que sobem de dentro de uma máscara. */
export function SectionHeading({ index, title, subtitle }: { index: string; title: string; subtitle: string }) {
  const reduce = useReducedMotion();
  const view = { once: true, margin: "-80px" } as const;

  const words = (text: string, base: number) =>
    text.split(" ").map((w, i) => (
      <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.1em] align-bottom last:mr-0">
        <motion.span
          className="inline-block"
          initial={reduce ? false : { y: "105%" }}
          whileInView={{ y: "0%" }}
          viewport={view}
          transition={{ duration: 0.75, delay: base + i * 0.05, ease: EASE }}
        >
          {w}
        </motion.span>
      </span>
    ));

  return (
    <div className="mb-12 max-w-3xl">
      <div className="flex items-center gap-4">
        <ScrambleText text={index} className="font-mono text-xs tracking-[0.2em] whitespace-nowrap text-cyan" />
        <motion.span
          aria-hidden
          className="h-px max-w-40 flex-1 origin-left bg-gradient-to-r from-cyan/60 to-transparent"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={view}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
        />
      </div>
      <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl" aria-label={`${title} ${subtitle}`}>
        <span aria-hidden className="block">{words(title, 0.05)}</span>
        <span aria-hidden className="block text-muted">{words(subtitle, 0.2)}</span>
      </h2>
    </div>
  );
}
