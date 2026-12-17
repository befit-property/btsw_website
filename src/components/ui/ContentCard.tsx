"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Program } from "@/types";
import { AnimatedImage } from "@/components/ui/AnimatedImage";

/**
 * Program pillar card: image header with eyebrow + number, then title,
 * description and an "Explore" affordance. The whole card is one link.
 */
export function ContentCard({ program, index }: { program: Program; index: number }) {
  return (
    <motion.a
      href={program.href}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.2, 0.7, 0.2, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-forest transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-card motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative h-[220px] sm:h-[240px]">
        <AnimatedImage
          media={program.media}
          className="absolute inset-0"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          artVariant={1}
          figure={52}
          decorative
        />
        {/* <span className="absolute left-4 top-4 rounded-full bg-forest/90 px-3 py-1.5 text-xs font-medium text-white">
          {program.eyebrow}
        </span> */}
        <span aria-hidden="true" className="absolute bottom-3.5 right-4 font-display text-[44px] font-bold text-white/85">
          {program.num}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <h3 className="text-[21px] font-bold leading-tight">{program.title}</h3>
        <p className="flex-1 text-[15px] leading-relaxed text-ink-muted">{program.description}</p>
        <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
          Explore Program
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </motion.a>
  );
}
