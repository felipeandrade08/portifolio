"use client";

import { ArrowRight, Copy, ExternalLink, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { navLinks, site } from "@/data/site";

type Item = { id: string; label: string; hint: string; icon: "go" | "link" | "copy"; run: () => void };

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => {
      close();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    };
    const link = (url: string) => () => {
      close();
      window.open(url, "_blank", "noopener,noreferrer");
    };
    return [
      ...navLinks.map((l) => ({ id: l.href, label: `Ir para ${l.label}`, hint: "Seção", icon: "go" as const, run: go(l.href) })),
      {
        id: "cv-view",
        label: "Ver meu currículo",
        hint: "Currículo",
        icon: "go" as const,
        run: () => {
          close();
          window.dispatchEvent(new Event("open-resume"));
        },
      },
      {
        id: "cv-pdf",
        label: "Baixar currículo (PDF)",
        hint: "Currículo",
        icon: "link" as const,
        run: () => {
          close();
          const a = document.createElement("a");
          a.href = "/curriculo/Felipe_Silva_Andrade_Curriculo.pdf";
          a.download = "";
          a.click();
        },
      },
      { id: "gh", label: "Abrir GitHub", hint: "Link", icon: "link", run: link(site.github) },
      { id: "in", label: "Abrir LinkedIn", hint: "Link", icon: "link", run: link(site.linkedin) },
      { id: "cv", label: "Abrir CurrículosPRO (site no ar)", hint: "Projeto", icon: "link", run: link("https://www.curriculospro.site") },
      {
        id: "mail",
        label: "Copiar meu e-mail",
        hint: site.email,
        icon: "copy",
        run: () => {
          navigator.clipboard?.writeText(site.email).catch(() => {});
          close();
          setToast("E-mail copiado!");
          setTimeout(() => setToast(null), 2200);
        },
      },
    ];
  }, [close]);

  const filtered = items.filter((i) => (i.label + " " + i.hint).toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 20);
  }, [open]);

  function onInputKey(e: React.KeyboardEvent) {
    if (e.key === "Escape") close();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    }
    if (e.key === "Enter") filtered[active]?.run();
  }

  const Icon = ({ kind }: { kind: Item["icon"] }) =>
    kind === "copy" ? <Copy className="size-4" aria-hidden /> : kind === "link" ? <ExternalLink className="size-4" aria-hidden /> : <ArrowRight className="size-4" aria-hidden />;

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[15vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => e.target === e.currentTarget && close()}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Busca rápida"
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
              initial={{ y: -12, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -12, scale: 0.98 }}
            >
              <label className="flex items-center gap-3 border-b border-line px-4">
                <Search className="size-4 text-muted" aria-hidden />
                <span className="sr-only">Buscar</span>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onInputKey}
                  placeholder="Para onde você quer ir?"
                  className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
                />
                <kbd className="rounded border border-line px-1.5 font-mono text-[10px] text-muted">ESC</kbd>
              </label>
              <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
                {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">Nada encontrado.</li>}
                {filtered.map((item, i) => (
                  <li key={item.id} role="option" aria-selected={i === active}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)}
                      onClick={item.run}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm ${
                        i === active ? "bg-surface-2 text-text" : "text-muted"
                      }`}
                    >
                      <span className={i === active ? "text-cyan" : ""}>
                        <Icon kind={item.icon} />
                      </span>
                      <span className="flex-1">{item.label}</span>
                      <span className="truncate font-mono text-[11px] text-muted">{item.hint}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-line bg-surface px-5 py-3 text-sm shadow-xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
