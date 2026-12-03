import { stack, tools } from "@/data/stack";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";
import { StaggerList } from "./fx/StaggerList";

export function Stack() {
  return (
    <section id="stack" className="border-y border-line bg-surface/30">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
        <SectionHeading index="02 / TECNOLOGIAS" title="O que estou aprendendo" subtitle="na prática, em projetos pessoais." />
        <Reveal className="-mt-6 mb-10 flex max-w-3xl items-start gap-3 rounded-xl border border-cyan/20 bg-cyan/[0.04] px-4 py-3 text-sm text-muted">
          <span className="mt-1.5 size-2 shrink-0 animate-pulse rounded-full bg-cyan" aria-hidden />
          <span>
            <strong className="text-text">Nível iniciante em todas.</strong> São conhecimentos que venho estudando e aplicando em projetos pessoais e de
            estudo, e sigo aprendendo todo dia.
          </span>
        </Reveal>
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
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wider ${
                      g.learning ? "border-amber/30 text-amber" : "border-cyan/30 text-cyan"
                    }`}
                  >
                    {g.learning ? "ESTUDANDO AGORA" : "EM APRENDIZADO"}
                  </span>
                </div>
                <StaggerList
                  items={g.items}
                  className="mt-6 flex flex-wrap gap-2"
                  itemClassName="cursor-default rounded-lg border border-line bg-bg/50 px-3 py-1.5 font-mono text-xs text-text/90"
                />
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
          <span>Também estou aprendendo:</span>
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
