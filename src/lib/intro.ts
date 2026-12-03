"use client";

import { useSyncExternalStore } from "react";

/**
 * Estado da intro de abertura, compartilhado entre os componentes do topo.
 * A intro roda uma vez por sessão; quando termina (ou é pulada), o hero começa a entrar.
 */
import { INTRO_KEY } from "./intro-script";

let done = false;
const listeners = new Set<() => void>();

function readSkip() {
  return typeof document !== "undefined" && document.documentElement.dataset.intro === "skip";
}

export function finishIntro() {
  if (done) return;
  done = true;
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {}
  document.documentElement.dataset.intro = "skip";
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/** `true` quando a intro acabou: é o sinal para as animações do hero começarem. */
export function useIntroDone() {
  return useSyncExternalStore(
    subscribe,
    () => done || readSkip(),
    () => false,
  );
}

// Se a intro já estava pulada quando a página carregou (fixo durante a visita).
let skippedAtLoad: boolean | null = null;
const noop = () => () => {};

/** `true` se a intro deve ser pulada nesta carga da página (já vista ou movimento reduzido). */
export function useIntroSkipped() {
  return useSyncExternalStore(
    noop,
    () => {
      if (skippedAtLoad === null) {
        let s = readSkip();
        try {
          s = s || !!sessionStorage.getItem(INTRO_KEY) || matchMedia("(prefers-reduced-motion: reduce)").matches;
        } catch {}
        skippedAtLoad = s;
      }
      return skippedAtLoad;
    },
    () => false,
  );
}
