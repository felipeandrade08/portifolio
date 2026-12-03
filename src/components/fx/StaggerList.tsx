"use client";

import { motion, useReducedMotion } from "motion/react";

/** Lista de etiquetas que entram uma depois da outra quando aparecem na tela. */
export function StaggerList({ items, className, itemClassName }: { items: string[]; className?: string; itemClassName?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.ul
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      variants={{ show: { transition: { staggerChildren: 0.045, delayChildren: 0.15 } } }}
    >
      {items.map((t) => (
        <motion.li
          key={t}
          className={itemClassName}
          variants={{
            hidden: { opacity: 0, y: 10, scale: 0.85 },
            show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 380, damping: 22 } },
          }}
          whileHover={{ y: -3, borderColor: "rgb(85 216 244 / 0.45)" }}
        >
          {t}
        </motion.li>
      ))}
    </motion.ul>
  );
}
