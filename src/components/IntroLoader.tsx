"use client";

import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useLayoutEffect, useState } from "react";
import { finishIntro, useIntroSkipped } from "@/lib/intro";

const bootLines = ["iniciando felipe.dev", "carregando projetos", "conectando ao GitHub", "tudo pronto"];
const EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Tela de abertura: linhas de boot, contador até 100% e o monograma F.A.
 * Depois a tela se abre ao meio e o hero entra. Roda uma vez por sessão.
 */
export function IntroLoader() {
  const [phase, setPhase] = useState<"boot" | "logo" | "open" | "gone">("boot");
  const count = useMotionValue(0);
  const pct = useTransform(count, (v) => `${Math.round(v)}%`);
  const bar = useTransform(count, (v) => v / 100);

  const skipped = useIntroSkipped();

  // Já vista nesta sessão: libera o hero na hora (e reaplica o atributo que o Strict Mode limpa em dev).
  useLayoutEffect(() => {
    if (skipped) finishIntro();
  }, [skipped]);

  useEffect(() => {
    if (skipped) return;
    document.documentElement.style.overflow = "hidden";
    // A intro dura ~1,3s contados desde o início do carregamento: se o JS demorou, ela encurta.
    const elapsed = performance.now() / 1000;
    const countDur = Math.max(0.35, 0.9 - elapsed);
    const counter = animate(count, 100, { duration: countDur, ease: [0.65, 0, 0.35, 1] });
    const t1 = setTimeout(() => setPhase("logo"), countDur * 1000);
    const t2 = setTimeout(() => open(), countDur * 1000 + 380);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && open();
    window.addEventListener("keydown", onKey);
    return () => {
      counter.stop();
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skipped]);

  function open() {
    setPhase((p) => (p === "open" || p === "gone" ? p : "open"));
    document.documentElement.style.overflow = "";
    finishIntro();
  }

  if (skipped || phase === "gone") return null;

  const opening = phase === "open";

  return (
    <div id="intro" className="fixed inset-0 z-[60]">
      {/* Duas metades que se abrem */}
      {(["top", "bottom"] as const).map((half) => (
        <motion.div
          key={half}
          aria-hidden
          className={`absolute inset-x-0 h-1/2 bg-bg ${half === "top" ? "top-0" : "bottom-0"}`}
          animate={opening ? { y: half === "top" ? "-100%" : "100%" } : { y: 0 }}
          transition={{ duration: 0.75, ease: EASE }}
          onAnimationComplete={() => opening && half === "top" && setPhase("gone")}
        />
      ))}

      {/* Linha de luz no corte */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-1/2 h-px origin-center bg-gradient-to-r from-transparent via-cyan to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={opening ? { scaleX: 1.4, opacity: [1, 0] } : phase === "logo" ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: opening ? 0.7 : 0.6, ease: EASE }}
        style={{ boxShadow: "0 0 24px 2px rgb(85 216 244 / 0.6)" }}
      />

      <AnimatePresence>
        {!opening && (
          <motion.div
            key="content"
            aria-hidden
            className="absolute inset-0 grid place-items-center"
            exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
            transition={{ duration: 0.35 }}
          >
            <div aria-hidden className="grid-bg absolute inset-0 opacity-60" />
            <div className="relative flex w-[min(360px,80vw)] flex-col items-center">
              {/* Monograma */}
              <div className="relative mb-10 h-24">
                <motion.div
                  className="flex items-baseline text-7xl font-extrabold tracking-[-0.06em] sm:text-8xl"
                  initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.span initial={{ x: 18 }} animate={{ x: phase === "logo" ? 0 : 18 }} transition={{ type: "spring", bounce: 0.5 }}>
                    F
                  </motion.span>
                  <motion.span
                    className="text-cyan"
                    initial={{ scale: 0 }}
                    animate={{ scale: phase === "logo" ? [0, 1.6, 1] : 0 }}
                    transition={{ duration: 0.35 }}
                    style={{ textShadow: "0 0 24px rgb(85 216 244 / 0.9)" }}
                  >
                    .
                  </motion.span>
                  <motion.span initial={{ x: -18 }} animate={{ x: phase === "logo" ? 0 : -18 }} transition={{ type: "spring", bounce: 0.5 }}>
                    A
                  </motion.span>
                </motion.div>
              </div>

              {/* Linhas de boot */}
              <div className="w-full space-y-1.5 font-mono text-[12px]">
                {bootLines.map((l, i) => (
                  <motion.p
                    key={l}
                    className="flex justify-between text-muted"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.12, duration: 0.2 }}
                  >
                    <span>
                      <span className="text-green">❯</span> {l}
                    </span>
                    <motion.span
                      className={i === bootLines.length - 1 ? "text-cyan" : "text-green"}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.15 + i * 0.12 }}
                    >
                      {i === bootLines.length - 1 ? "●" : "✓"}
                    </motion.span>
                  </motion.p>
                ))}
              </div>

              {/* Progresso */}
              <div className="mt-6 h-px w-full overflow-hidden bg-line">
                <motion.div className="h-full origin-left bg-gradient-to-r from-cyan to-blue" style={{ scaleX: bar }} />
              </div>
              <div className="mt-2 flex w-full justify-between font-mono text-[11px] tracking-[0.2em] text-muted">
                <span>DEV / PORTFÓLIO</span>
                <motion.span className="text-text">{pct}</motion.span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!opening && (
        <button
          type="button"
          onClick={open}
          className="absolute right-5 bottom-5 rounded-full border border-line px-4 py-2 font-mono text-xs text-muted transition hover:border-cyan/40 hover:text-text"
        >
          Pular intro ›
        </button>
      )}
    </div>
  );
}
