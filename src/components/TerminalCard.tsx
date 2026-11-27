"use client";

import { motion, useReducedMotion } from "motion/react";

const lines = [
  { prompt: true, text: "whoami" },
  { prompt: false, text: "felipe-andrade · estudante de ADS" },
  { prompt: true, text: "cat stack.txt" },
  { prompt: false, text: "next.js · typescript · node · sql" },
  { prompt: true, text: "git status" },
  { prompt: false, text: "em busca de estágio em TI ✓" },
];

export function TerminalCard() {
  const reduce = useReducedMotion();
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-[#0a111d]/95 shadow-2xl shadow-black/40 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-[11px] text-muted">~/felipe — zsh</span>
      </div>
      <div className="space-y-1.5 p-4 font-mono text-[12.5px] leading-relaxed">
        {lines.map((l, i) => (
          <motion.p
            key={i}
            initial={reduce ? false : { opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + i * 0.35, duration: 0.3 }}
            className={l.prompt ? "text-text" : "text-muted"}
          >
            {l.prompt && <span className="text-green">❯ </span>}
            {l.text}
          </motion.p>
        ))}
      </div>
    </div>
  );
}
