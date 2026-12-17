"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const segments = ["bg-coral", "bg-leaf", "bg-sky", "bg-sun"];

/** The four-colour brand rule from the logo, drawn in segment by segment. */
export function ColorBar({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex h-[5px] w-[280px] max-w-full overflow-hidden rounded", className)}>
      {segments.map((bg, i) => (
        <motion.span
          key={bg}
          className={cn("flex-1 origin-left", bg)}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.5 + i * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
        />
      ))}
    </div>
  );
}
