"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Check, Download, Expand, FileText, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { resumeFiles, tabs, timeline } from "@/data/resume";

const EASE = [0.22, 1, 0.36, 1] as const;
export const OPEN_RESUME = "open-resume";

/** Abre o currículo em tela cheia de qualquer lugar da página. */
export function openResume() {
  window.dispatchEvent(new Event(OPEN_RESUME));
}

/* ---------- Botão de download com animação ---------- */
export function DownloadButton({ href, label, primary = false }: { href: string; label: string; primary?: boolean }) {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  function onClick() {
    if (state !== "idle") return;
    setState("busy");
    setTimeout(() => setState("done"), 900);
    setTimeout(() => setState("idle"), 2800);
  }
  return (
    <a
      href={href}
      download
      onClick={onClick}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-bold transition ${
        primary
          ? "bg-gradient-to-r from-cyan to-blue text-bg shadow-[0_10px_40px_-12px_rgb(85_216_244/0.8)] hover:-translate-y-0.5"
          : "border border-line bg-surface/70 text-text hover:border-cyan/40"
      }`}
    >
      {/* barra de progresso */}
      <motion.span
        aria-hidden
        className={`absolute inset-y-0 left-0 ${primary ? "bg-white/25" : "bg-cyan/15"}`}
        initial={false}
        animate={{ width: state === "idle" ? "0%" : "100%", opacity: state === "done" ? 0 : 1 }}
        transition={{ duration: state === "busy" ? 0.9 : 0.4, ease: "easeInOut" }}
      />
      <span className="relative grid size-4 place-items-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {state === "done" ? (
            <motion.span key="ok" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}>
              <Check className="size-4" aria-hidden />
            </motion.span>
          ) : (
            <motion.span
              key="dl"
              animate={state === "busy" ? { y: [0, 14, -14, 0] } : { y: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="group-hover:animate-[nudge_0.9s_ease-in-out_infinite]"
            >
              <Download className="size-4" aria-hidden />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span className="relative">{state === "busy" ? "Baixando…" : state === "done" ? "Baixado!" : label}</span>
    </a>
  );
}

/* ---------- Folha do currículo com inclinação 3D ---------- */
function PaperPreview({ onOpen }: { onOpen: () => void }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [8, -8]), { stiffness: 160, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-10, 10]), { stiffness: 160, damping: 18 });
  const glare = useTransform([px, py], ([x, y]: number[]) => `radial-gradient(520px circle at ${x * 100}% ${y * 100}%, rgb(255 255 255 / 0.18), transparent 45%)`);

  function onMove(e: PointerEvent<HTMLButtonElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }

  return (
    <div style={{ perspective: 1200 }} className="relative mx-auto w-full max-w-[380px]">
      {/* folhas de trás */}
      <motion.div
        aria-hidden
        className="absolute inset-0 rounded-xl border border-line bg-surface-2"
        initial={reduce ? false : { rotate: 0, x: 0 }}
        whileInView={{ rotate: -6, x: -14 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3, ease: EASE }}
      />
      <motion.div
        aria-hidden
        className="absolute inset-0 rounded-xl border border-line bg-surface"
        initial={reduce ? false : { rotate: 0, x: 0 }}
        whileInView={{ rotate: 4, x: 12 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.4, ease: EASE }}
      />
      <motion.button
        type="button"
        onClick={onOpen}
        onPointerMove={onMove}
        onPointerLeave={() => {
          px.set(0.5);
          py.set(0.5);
        }}
        aria-label="Ver currículo em tela cheia"
        className="group relative block w-full overflow-hidden rounded-xl bg-white shadow-2xl shadow-black/60 ring-1 ring-white/10"
        style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        initial={reduce ? false : { opacity: 0, y: 60, rotateX: 25 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <Image src={resumeFiles.preview} alt="Prévia do currículo de Felipe Silva Andrade" width={1406} height={1988} sizes="380px" className="h-auto w-full" />
        {/* luz de "scanner" que passa ao abrir */}
        {!reduce && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-cyan/35 to-transparent mix-blend-multiply"
            initial={{ top: "-20%" }}
            whileInView={{ top: "120%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.7, ease: "easeInOut" }}
          />
        )}
        {!reduce && <motion.span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glare }} />}
        <span className="absolute inset-0 grid place-items-center bg-bg/0 transition duration-300 group-hover:bg-bg/55">
          <span className="flex translate-y-3 items-center gap-2 rounded-full bg-text px-4 py-2 text-sm font-bold text-bg opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Expand className="size-4" aria-hidden /> Ver em tela cheia
          </span>
        </span>
      </motion.button>
    </div>
  );
}

/* ---------- Linha do tempo com abas ---------- */
function Timeline() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("experiencia");
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const items = timeline[tab];

  return (
    <div>
      <div role="tablist" aria-label="Partes do currículo" className="mb-8 inline-flex rounded-full border border-line bg-surface/60 p-1">
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition ${active ? "text-bg" : "text-muted hover:text-text"}`}
            >
              {active && <motion.span layoutId="cv-tab" className="absolute inset-0 rounded-full bg-text" transition={{ type: "spring", bounce: 0.25, duration: 0.5 }} />}
              <span className="relative">{t.label}</span>
            </button>
          );
        })}
      </div>

      <div ref={ref} className="relative pl-8">
        {/* trilho e linha que se desenha ao rolar */}
        <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-line" />
        <motion.span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gradient-to-b from-cyan to-blue" style={{ scaleY: lineScale }} />

        <AnimatePresence mode="wait">
          <motion.ol key={tab} className="space-y-4" initial="hidden" animate="show" exit="exit" variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
            {items.map((it, i) => (
              <motion.li
                key={i}
                className="relative"
                variants={{
                  hidden: { opacity: 0, x: -24, filter: "blur(6px)" },
                  show: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: EASE } },
                  exit: { opacity: 0, x: 24, transition: { duration: 0.2 } },
                }}
              >
                <span aria-hidden className="absolute top-5 -left-8 grid size-[15px] place-items-center rounded-full border border-cyan/50 bg-bg">
                  <span className={`size-[7px] rounded-full ${it.current ? "bg-green" : "bg-cyan"}`} />
                  {it.current && <span className="absolute inset-0 animate-ping rounded-full border border-green/60" />}
                </span>
                <div className="group rounded-2xl border border-line bg-surface/60 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-cyan/30 hover:bg-surface">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                    <h3 className="font-bold">{it.title}</h3>
                    <span className="font-mono text-[11px] text-muted">{it.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{it.place}</p>
                  {it.note && <p className="mt-2 text-sm text-text/80">{it.note}</p>}
                  {it.current && (
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-green/30 px-2.5 py-0.5 font-mono text-[10px] text-green">
                      <span className="size-1.5 rounded-full bg-green" /> ATUAL
                    </span>
                  )}
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- Visualizador em tela cheia ---------- */
function Viewer({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex flex-col bg-black/80 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Currículo de Felipe Silva Andrade"
        >
          <div className="flex items-center gap-2 border-b border-white/10 bg-bg/80 px-4 py-3 sm:px-6" onClick={(e) => e.stopPropagation()}>
            <FileText className="size-4 text-cyan" aria-hidden />
            <span className="mr-auto truncate text-sm font-semibold">Felipe_Silva_Andrade_Curriculo.pdf</span>
            <a href={resumeFiles.pdf} target="_blank" rel="noreferrer" className="hidden rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-muted hover:text-text sm:block">
              Abrir PDF
            </a>
            <a href={resumeFiles.pdf} download className="inline-flex items-center gap-1.5 rounded-lg bg-text px-3 py-1.5 text-xs font-bold text-bg hover:bg-cyan">
              <Download className="size-3.5" aria-hidden /> Baixar
            </a>
            <button type="button" onClick={onClose} aria-label="Fechar" className="ml-1 grid size-8 place-items-center rounded-lg border border-line text-muted hover:text-text">
              <X className="size-4" aria-hidden />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 sm:p-8">
            <motion.div
              className="mx-auto w-full max-w-[820px] overflow-hidden rounded-lg bg-white shadow-2xl"
              initial={{ y: 60, scale: 0.94, opacity: 0, rotateX: 12 }}
              animate={{ y: 0, scale: 1, opacity: 1, rotateX: 0 }}
              exit={{ y: 40, scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={resumeFiles.preview} alt="Currículo de Felipe Silva Andrade" width={1406} height={1988} sizes="820px" className="h-auto w-full" priority />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Seção ---------- */
export function Resume() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useEffect(() => {
    const fn = () => setOpen(true);
    window.addEventListener(OPEN_RESUME, fn);
    return () => window.removeEventListener(OPEN_RESUME, fn);
  }, []);

  return (
    <>
      <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <Timeline />
        <div className="lg:sticky lg:top-28">
          <PaperPreview onOpen={() => setOpen(true)} />
          <motion.div
            className="mt-8 flex flex-wrap justify-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
          >
            <DownloadButton href={resumeFiles.pdf} label="Baixar PDF" primary />
            <DownloadButton href={resumeFiles.docx} label="Baixar Word" />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface/70 px-5 py-3 text-sm font-bold transition hover:border-cyan/40"
            >
              <Expand className="size-4" aria-hidden /> Visualizar
            </button>
          </motion.div>
          <p className="mt-4 text-center font-mono text-[11px] text-muted">1 página · atualizado em {resumeFiles.updated}</p>
        </div>
      </div>
      <Viewer open={open} onClose={close} />
    </>
  );
}
