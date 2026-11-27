import { ArrowUpRight, GitBranch } from "lucide-react";
import { getGitHubData } from "@/lib/github";
import { site } from "@/data/site";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";

const dateFmt = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric", timeZone: "America/Sao_Paulo" });
const yearFmt = new Intl.DateTimeFormat("pt-BR", { year: "numeric", timeZone: "America/Sao_Paulo" });

export async function GitHubSection() {
  const data = await getGitHubData();

  if (!data)
    return (
      <Reveal className="rounded-2xl border border-line bg-surface/60 p-8 text-center text-muted">
        Não consegui carregar os dados do GitHub agora.{" "}
        <a href={site.github} target="_blank" rel="noreferrer" className="text-cyan underline-offset-4 hover:underline">
          Veja direto no meu perfil
        </a>
        .
      </Reveal>
    );

  const total = data.languages.reduce((s, l) => s + l.count, 0) || 1;
  const stats = [
    { label: "Repositórios públicos", value: String(data.publicRepos) },
    { label: "Linguagens usadas", value: String(data.languages.length) },
    { label: "No GitHub desde", value: yearFmt.format(new Date(data.since)) },
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <Reveal className="space-y-5">
        <div className="grid grid-cols-3 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-line bg-surface/60 p-5">
              <p className="text-3xl font-extrabold text-gradient">{s.value}</p>
              <p className="mt-1 text-xs leading-snug text-muted">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-line bg-surface/60 p-6">
          <h3 className="font-mono text-xs tracking-[0.15em] text-muted">LINGUAGENS DOS MEUS REPOSITÓRIOS</h3>
          <div className="mt-5 flex h-2.5 overflow-hidden rounded-full bg-bg" aria-hidden>
            {data.languages.map((l, i) => (
              <span key={l.name} style={{ width: `${(l.count / total) * 100}%`, opacity: 1 - i * 0.13 }} className="bg-gradient-to-r from-cyan to-blue" />
            ))}
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {data.languages.map((l) => (
              <li key={l.name} className="flex justify-between">
                <span>{l.name}</span>
                <span className="font-mono text-muted">{Math.round((l.count / total) * 100)}%</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <ul className="grid gap-3 sm:grid-cols-2">
          {data.recent.map((r) => (
            <li key={r.name}>
              <SpotlightCard className="group h-full rounded-2xl border border-line bg-surface/60 transition hover:border-cyan/30">
                <a href={r.url} target="_blank" rel="noreferrer" className="flex h-full flex-col p-5">
                  <span className="flex items-center gap-2 font-bold">
                    <GitBranch className="size-4 text-cyan" aria-hidden />
                    <span className="truncate">{r.name}</span>
                    <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted transition group-hover:text-cyan" aria-hidden />
                  </span>
                  <span className="mt-2 line-clamp-2 flex-1 text-sm text-muted">{r.description ?? "Sem descrição."}</span>
                  <span className="mt-4 flex justify-between font-mono text-[11px] text-muted">
                    <span>{r.language ?? "—"}</span>
                    <span>{dateFmt.format(new Date(r.pushedAt))}</span>
                  </span>
                </a>
              </SpotlightCard>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

export function GitHubSkeleton() {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]" aria-busy="true" aria-label="Carregando dados do GitHub">
      <div className="h-72 animate-pulse rounded-2xl border border-line bg-surface/60" />
      <div className="h-72 animate-pulse rounded-2xl border border-line bg-surface/60" />
    </div>
  );
}
