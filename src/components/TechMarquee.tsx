import { stack, tools } from "@/data/stack";

const all = [...stack.flatMap((g) => g.items), ...tools];
const half = Math.ceil(all.length / 2);
const rows = [all.slice(0, half), all.slice(half)];

/** Faixa infinita com as tecnologias, em duas linhas que andam em sentidos opostos. */
export function TechMarquee() {
  return (
    <div aria-label="Tecnologias que eu uso" className="marquee-mask relative space-y-3 overflow-hidden border-y border-line bg-surface/20 py-6">
      <span className="sr-only">{all.join(", ")}</span>
      {rows.map((row, r) => (
        <div key={r} aria-hidden className="marquee-track flex w-max gap-3" style={{ animationDirection: r ? "reverse" : "normal", animationDuration: r ? "48s" : "40s" }}>
          {[...row, ...row, ...row, ...row].map((t, i) => (
            <span
              key={i}
              className="rounded-full border border-line bg-bg/60 px-4 py-2 font-mono text-xs whitespace-nowrap text-muted transition-colors hover:border-cyan/40 hover:text-cyan"
            >
              <span className="mr-2 text-cyan/70">◆</span>
              {t}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
