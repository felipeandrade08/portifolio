"use client";

import { FileText } from "lucide-react";
import { openResume } from "./Resume";

/** Botão que abre o currículo em tela cheia. */
export function ResumeButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openResume} className={className}>
      <FileText className="size-4" aria-hidden /> Currículo
    </button>
  );
}
