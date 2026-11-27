"use client";

import { Check, Copy, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { site } from "@/data/site";

type State = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string; fallback?: string };

const field =
  "w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-base outline-none transition placeholder:text-muted/60 focus:border-cyan/60 focus:ring-2 focus:ring-cyan/20";

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = (await res.json()) as { ok: boolean; error?: string; fallback?: string };
      if (json.ok) {
        form.reset();
        setState({ kind: "sent" });
      } else setState({ kind: "error", message: json.error ?? "Algo deu errado.", fallback: json.fallback });
    } catch {
      setState({ kind: "error", message: "Sem conexão. Tente de novo.", fallback: `mailto:${site.email}` });
    }
  }

  function copyEmail() {
    navigator.clipboard?.writeText(site.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-line bg-surface/70 p-6 sm:p-8" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold">Nome</span>
          <input name="name" required minLength={2} autoComplete="name" placeholder="Seu nome" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold">E-mail</span>
          <input name="email" type="email" required autoComplete="email" placeholder="voce@empresa.com" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold">Mensagem</span>
        <textarea name="message" required minLength={10} rows={5} placeholder="Conte sobre a vaga ou o projeto" className={`${field} resize-y`} />
      </label>
      <label className="hidden" aria-hidden>
        Empresa <input name="company" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={state.kind === "sending"}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan to-blue px-6 py-3.5 font-bold text-bg transition hover:opacity-90 disabled:opacity-60"
        >
          {state.kind === "sending" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
          {state.kind === "sending" ? "Enviando..." : "Enviar mensagem"}
        </button>
        <button type="button" onClick={copyEmail} className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3.5 text-sm font-semibold transition hover:border-cyan/40">
          {copied ? <Check className="size-4 text-green" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          {copied ? "Copiado!" : "Copiar e-mail"}
        </button>
      </div>

      <div aria-live="polite" className="min-h-6 text-sm">
        {state.kind === "sent" && <p className="text-green">Mensagem enviada! Respondo o mais rápido possível.</p>}
        {state.kind === "error" && (
          <p className="text-amber">
            {state.message}{" "}
            {state.fallback && (
              <a href={state.fallback} className="underline underline-offset-4">
                Enviar pelo seu e-mail
              </a>
            )}
          </p>
        )}
      </div>
    </form>
  );
}
