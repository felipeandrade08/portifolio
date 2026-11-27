"use client";

import { useEffect, useState } from "react";
import { roles } from "@/data/site";

/** Digita e apaga as frases de `roles` em sequência. */
export function RoleTyper() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = roles[index];
    const done = !deleting && text === full;
    const empty = deleting && text === "";
    const delay = done ? 1800 : deleting ? 35 : 70;
    const t = setTimeout(() => {
      if (done) return setDeleting(true);
      if (empty) {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
        return;
      }
      setText(full.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index]);

  return (
    <span className="font-mono text-cyan">
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden>
        {text}
        <span className="caret" />
      </span>
    </span>
  );
}
