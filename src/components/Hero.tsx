import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { HeroGlow } from "./HeroGlow";
import { ResumeButton } from "./ResumeButton";
import { Enter } from "./hero/Enter";
import { HeroBackdrop } from "./hero/HeroBackdrop";
import { Magnetic } from "./hero/Magnetic";
import { SplitHeadline } from "./hero/SplitHeadline";
import { TiltCard } from "./hero/TiltCard";
import { RoleTyper } from "./RoleTyper";
import { TerminalCard } from "./TerminalCard";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-40">
      <HeroBackdrop />
      <HeroGlow />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Enter from="scale">
            <p className="inline-flex items-center gap-2 rounded-full border border-green/25 bg-green/5 px-3 py-1.5 font-mono text-[11px] tracking-[0.15em] text-green">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-green opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-green" />
              </span>
              {site.status.toUpperCase()}
            </p>
          </Enter>
          <SplitHeadline line1="Olá, eu sou o Felipe." line2="Futuro desenvolvedor full stack." />
          <Enter from="blur" delay={0.5}>
            <p className="mt-6 text-lg text-muted sm:text-xl">
              Estou aprendendo a criar <RoleTyper />
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              Estudante de Análise e Desenvolvimento de Sistemas na Estácio, em fase de aprendizado. Pratico desenvolvimento web em projetos pessoais,
              alguns já no ar, e hoje também estudo infraestrutura e monitoramento.
            </p>
          </Enter>
          <Enter delay={0.62}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Magnetic><a
                href="#projetos"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan to-blue px-6 py-3.5 font-bold text-bg shadow-lg shadow-cyan/20 transition hover:shadow-cyan/40"
              >
                Ver projetos <ArrowDownRight className="size-4 transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden />
              </a></Magnetic>
              <Magnetic><a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-line bg-surface/60 px-6 py-3.5 font-bold transition hover:border-cyan/40"
              >
                GitHub <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a></Magnetic>
              <Magnetic><a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-line bg-surface/60 px-6 py-3.5 font-bold transition hover:border-cyan/40"
              >
                LinkedIn <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a></Magnetic>
              <Magnetic><ResumeButton className="inline-flex items-center gap-2 rounded-xl border border-cyan/30 bg-cyan/5 px-6 py-3.5 font-bold text-cyan transition hover:border-cyan/60 hover:bg-cyan/10" /></Magnetic>
            </div>
            <p className="mt-7 flex items-center gap-2 font-mono text-xs text-muted">
              <MapPin className="size-3.5" aria-hidden /> {site.location}
              <span className="mx-2 hidden h-3 w-px bg-line sm:inline-block" />
              <span className="hidden sm:inline">
                Dica: aperte <kbd className="rounded border border-line px-1.5">Ctrl</kbd> + <kbd className="rounded border border-line px-1.5">K</kbd>
              </span>
            </p>
          </Enter>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <TiltCard delay={0.25}>
          <div className="rounded-2xl border border-line bg-surface/90 p-6 sm:backdrop-blur">
            <div className="flex items-center gap-4">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border border-line">
                <Image src="/foto.webp" alt={`Foto de ${site.name}`} fill sizes="80px" className="object-cover object-top" priority />
              </div>
              <div>
                <p className="text-xl font-extrabold">{site.name}</p>
                <p className="font-mono text-xs text-cyan">{site.role}</p>
              </div>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {[
                ["Formação", "ADS · Estácio"],
                ["Foco", "Full stack"],
                ["Estudando", "Infra & monitoramento"],
                ["Disponível", "Estágio"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-line bg-bg/40 p-3">
                  <dt className="font-mono text-[10px] tracking-[0.15em] text-muted uppercase">{k}</dt>
                  <dd className="mt-1 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          </TiltCard>
          <Enter from="up" delay={0.45} className="relative mt-4 sm:-mr-8 sm:ml-10">
            <TerminalCard />
          </Enter>
        </div>
      </div>
    </section>
  );
}
