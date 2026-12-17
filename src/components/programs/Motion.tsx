"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** Fades and lifts its content into view once, when it scrolls into view. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Endless horizontal strip. Stops moving when the user prefers reduced motion. */
export function Marquee({ items, duration = 40, className = "" }: { items: ReactNode[]; duration?: number; className?: string }) {
  const reduce = useReducedMotion();
  const loop = [...items, ...items];
  return (
    <div className={`overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}>
      <motion.div
        className="flex w-max gap-14 py-2"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {loop.map((item, i) => (
          <div key={i} className="shrink-0" aria-hidden={i >= items.length || undefined}>
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  );
}