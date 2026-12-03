"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { useIntroDone } from "@/lib/intro";

const lines = [
  { prompt: true, text: "whoami" },
  { prompt: false, text: "felipe-andrade · estudante de ADS" },
  { prompt: true, text: "cat stack.txt" },
  { prompt: false, text: "next.js · typescript · node · sql" },
  { prompt: true, text: "git status" },
  { prompt: false, text: "em busca de estágio em TI ✓" },
];
const total = lines.reduce((a, l) => a + l.text.length, 0);
// posição (em caracteres) onde cada linha começa
const starts = lines.map((_, i) => lines.slice(0, i).reduce((a, l) => a + l.text.length, 0));

/** Terminal que digita os comandos depois que a intro termina. As respostas aparecem de uma vez, como num terminal de verdade. */
export function TerminalCard() {
  const reduce = useReducedMotion();
  const ready = useIntroDone();
  const [typed, setTyped] = useState(0);
  const shown = reduce ? total : typed;

  useEffect(() => {
    if (!ready || reduce || typed >= total) return;
    // descobre em que linha estamos para decidir a velocidade
    let acc = 0;
    let line = 0;
    while (line < lines.length && acc + lines[line].text.length <= typed) acc += lines[line++].text.length;
    const cur = lines[line];
    const atStart = typed === acc;
    let wait: number;
    let step = 1;
    if (cur.prompt) wait = atStart ? (typed === 0 ? 900 : 380) : 55;
    else {
      wait = 140; // a resposta aparece inteira
      step = cur.text.length;
    }
    const t = setTimeout(() => setTyped((v) => Math.min(total, v + step)), wait);
    return () => clearTimeout(t);
  }, [ready, reduce, typed]);

  // Calcula quais linhas já apareceram e quantos caracteres de cada uma
  const rendered = lines
    .map((l, i) => {
      const start = starts[i];
      const n = Math.max(0, Math.min(l.text.length, shown - start));
      if (shown < start || (!l.prompt && n === 0)) return null;
      return { ...l, i, n };
    })
    .filter((l): l is NonNullable<typeof l> => l !== null);

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-[#0a111d]/95 shadow-2xl shadow-black/40 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-[11px] text-muted">~/felipe — zsh</span>
      </div>
      <div className="min-h-[178px] space-y-1.5 p-4 font-mono text-[12.5px] leading-relaxed">
        <span className="sr-only">{lines.map((l) => (l.prompt ? `$ ${l.text}` : l.text)).join(". ")}</span>
        {rendered.map((l, k) => (
          <p key={l.i} aria-hidden className={l.prompt ? "text-text" : "text-muted"}>
            {l.prompt && <span className="text-green">❯ </span>}
            {l.text.slice(0, l.n)}
            {k === rendered.length - 1 && <span className="caret" />}
          </p>
        ))}
      </div>
    </div>
  );
}
