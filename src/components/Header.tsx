"use client";

import { Command, Menu, X } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { useIntroDone } from "@/lib/intro";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const ready = useIntroDone();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openPalette = () => window.dispatchEvent(new Event("open-command"));

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : undefined}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className={`enter-anim fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Navegação principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" className="flex items-center gap-3" aria-label={`${site.name}, início`}>
          <span className="flex size-9 items-center justify-center rounded-lg border border-line bg-surface text-sm font-extrabold">
            <span>
              F<span className="text-cyan">.</span>A
            </span>
          </span>
          <span className="hidden font-mono text-[11px] tracking-[0.2em] text-muted sm:block">DEV / PORTFÓLIO</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="rounded-md px-3 py-2 text-sm text-muted transition hover:text-text">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            className="hidden items-center gap-2 rounded-lg border border-line px-3 py-2 font-mono text-xs text-muted transition hover:border-cyan/40 hover:text-text sm:flex"
            aria-label="Abrir busca rápida"
          >
            <Command className="size-3.5" aria-hidden /> K
          </button>
          <a
            href="#contato"
            className="hidden rounded-lg bg-text px-4 py-2 text-sm font-bold text-bg transition hover:bg-cyan md:block"
          >
            Vamos conversar
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-lg border border-line md:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line px-5 pb-5 md:hidden">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-4 text-lg">
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openPalette();
            }}
            className="mt-4 w-full rounded-lg border border-line py-3 font-mono text-sm text-muted"
          >
            Busca rápida
          </button>
        </div>
      )}

      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-[-1px] h-px origin-left bg-gradient-to-r from-cyan to-blue"
      />
    </motion.header>
  );
}
