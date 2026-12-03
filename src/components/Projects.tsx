"use client";

import Image from "next/image";
import { ArrowUpRight, Check, Lock, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { categories, projects, type Category, type Project } from "@/data/projects";
import { SpotlightCard } from "./SpotlightCard";

const statusStyle: Record<Project["status"], string> = {
  Publicado: "border-green/30 text-green",
  "Em evolução": "border-cyan/30 text-cyan",
  "Em construção": "border-amber/30 text-amber",
};

function Cover({ project, className = "" }: { project: Project; className?: string }) {
  if (project.image)
    return (
      <Image
        src={project.image}
        alt={`Tela do projeto ${project.name}`}
        fill
        sizes="(min-width: 1024px) 560px, 100vw"
        className={`object-cover object-top ${className}`}
      />
    );
  return (
    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,rgb(242_199_107/0.15),transparent_60%)]">
      <pre aria-hidden className="font-mono text-[11px] leading-relaxed text-muted">
{`agent ──▶ zabbix-server ──▶ postgres
snmp  ──▶      │
               ├──▶ grafana (NOC)
               └──▶ telegram (alertas)`}
      </pre>
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Category | "todos">("todos");
  const [selected, setSelected] = useState<Project | null>(null);
  const list = projects.filter((p) => filter === "todos" || p.category === filter);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <>
      <div className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Filtrar projetos">
        {categories.map((c) => {
          const active = filter === c.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(c.id)}
              className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${active ? "text-bg" : "text-muted hover:text-text"}`}
            >
              {active && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-text" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
              )}
              <span className="relative">{c.label}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 50, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={p.featured && filter === "todos" ? "md:col-span-2" : ""}
            >
              <SpotlightCard className="group h-full overflow-hidden rounded-2xl border border-line bg-surface/60 transition hover:border-cyan/30">
                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  className={`block w-full text-left ${p.featured && filter === "todos" ? "md:grid md:grid-cols-[1.2fr_1fr]" : ""}`}
                  aria-label={`Ver detalhes de ${p.name}`}
                >
                  <div className={`relative overflow-hidden border-b border-line bg-bg ${p.featured && filter === "todos" ? "aspect-[16/9] md:aspect-auto md:min-h-80 md:border-r md:border-b-0" : "aspect-[16/9]"}`}>
                    <motion.div
                      className="absolute inset-0"
                      initial={{ scale: 1.15 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Cover project={p} className="transition duration-700 group-hover:scale-[1.04]" />
                    </motion.div>
                    {/* Cortina que sobe revelando a imagem (não recorta a imagem, para o carregamento preguiçoso funcionar) */}
                    <motion.div
                      aria-hidden
                      className="absolute inset-0 z-10 origin-top bg-surface-2"
                      initial={{ scaleY: 1 }}
                      whileInView={{ scaleY: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 1, ease: [0.65, 0, 0.35, 1], delay: 0.15 }}
                    />
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] tracking-[0.15em] text-cyan uppercase">{p.area}</span>
                      <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${statusStyle[p.status]}`}>{p.status}</span>
                    </div>
                    <h3 className="mt-4 flex items-center gap-2 text-2xl font-extrabold tracking-tight">
                      {p.name}
                      <ArrowUpRight className="size-5 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" aria-hidden />
                    </h3>
                    <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {p.stack.map((t) => (
                        <li key={t} className="rounded-md border border-line px-2.5 py-1 font-mono text-[11px] text-text/80">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              </SpotlightCard>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => e.target === e.currentTarget && setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-title"
              className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-line bg-surface sm:rounded-3xl"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
            >
              <div className="relative aspect-[16/8] border-b border-line bg-bg">
                <Cover project={selected} />
                <button
                  type="button"
                  autoFocus
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 grid size-10 place-items-center rounded-full border border-line bg-bg/80 backdrop-blur"
                  aria-label="Fechar"
                >
                  <X className="size-5" aria-hidden />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <span className="font-mono text-[11px] tracking-[0.15em] text-cyan uppercase">{selected.area}</span>
                <h3 id="project-title" className="mt-2 text-3xl font-extrabold tracking-tight">
                  {selected.name}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{selected.summary}</p>
                <h4 className="mt-7 font-mono text-xs tracking-[0.15em] text-muted">DESTAQUES</h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex gap-3 leading-relaxed">
                      <Check className="mt-1 size-4 shrink-0 text-green" aria-hidden />
                      {h}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {selected.stack.map((t) => (
                    <li key={t} className="rounded-md border border-line px-2.5 py-1 font-mono text-[11px]">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  {selected.live && (
                    <a href={selected.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-text px-5 py-3 font-bold text-bg transition hover:bg-cyan">
                      Acessar o site <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  )}
                  {selected.repo && (
                    <a href={selected.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 font-bold transition hover:border-cyan/40">
                      Ver código <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  )}
                  {selected.privateRepo && (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 text-muted">
                      <Lock className="size-4" aria-hidden /> Repositório privado
                    </span>
                  )}
                  {!selected.repo && !selected.privateRepo && !selected.live && (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-amber/30 px-5 py-3 text-amber">Repositório em breve</span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
