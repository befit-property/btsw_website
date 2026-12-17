"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ImageTile } from "./Media";
// import { Reveal } from "./motion";
import { Reveal } from "@/components/ui/Reveal";

type Action = { label: string; href: string };

export function ProgramHero({
  eyebrow,
  title,
  intro,
  chips = [],
  primary,
  secondary,
  images,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  chips?: string[];
  primary: Action;
  secondary?: Action;
  images: { tone: string; src?: string }[];
}) {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-forest text-on-dark">
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-6 pb-24 pt-20 lg:grid-cols-2 lg:pt-28">
        <Reveal>
          <p className="inline-flex rounded-full bg-brand px-4 py-1.5 text-xs font-semibold text-forest">{eyebrow}</p>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] text-white md:text-7xl">{title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-dark-muted">{intro}</p>
          {chips.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2">
              {chips.map((c) => (
                <li key={c} className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-on-dark">
                  {c}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={primary.href}
              className="rounded-md bg-brand-strong px-6 py-3.5 font-semibold text-white transition hover:bg-brand-hover"
            >
              {primary.label}
            </Link>
            {secondary && (
              <Link
                href={secondary.href}
                className="rounded-md border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:border-yellow hover:text-yellow"
              >
                {secondary.label}
              </Link>
            )}
          </div>
        </Reveal>

        <div className="grid grid-cols-3 gap-4 md:gap-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              className={i === 1 ? "mt-16" : i === 2 ? "mt-8" : ""}
              animate={reduce ? undefined : { y: [0, i % 2 ? 18 : -18, 0] }}
              transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ImageTile src={img.src} tone={img.tone} className="aspect-[3/5] rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}