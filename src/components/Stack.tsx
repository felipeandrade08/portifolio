import { stack, tools } from "@/data/stack";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";

export function Stack() {
  return (
    <section id="stack" className="border-y border-line bg-surface/30">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <SectionHeading index="02 / TECNOLOGIAS" title="Ferramentas que eu uso" subtitle="para tirar ideias do papel." />
        <div className="grid gap-4 md:grid-cols-2">
          {stack.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.06}>
              <SpotlightCard
                className={`h-full rounded-2xl border p-7 transition hover:border-cyan/30 ${
                  g.learning ? "border-amber/25 bg-amber/[0.03]" : "border-line bg-surface/60"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold">{g.title}</h3>
                    <p className="mt-1 text-sm text-muted">{g.description}</p>
                  </div>
                  {g.learning && (
                    <span className="shrink-0 rounded-full border border-amber/30 px-2.5 py-1 font-mono text-[10px] tracking-wider text-amber">
                      ESTUDANDO
                    </span>
                  )}
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <li key={t} className="rounded-lg border border-line bg-bg/50 px-3 py-1.5 font-mono text-xs text-text/90">
                      {t}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
          <span>Ferramentas do dia a dia:</span>
          {tools.map((t) => (
            <span key={t} className="rounded-md border border-line px-2.5 py-1">
              {t}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
