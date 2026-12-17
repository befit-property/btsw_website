"use client";

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CirclePlay, Pause, Play } from "lucide-react";
import type { MediaAsset } from "@/types";
import { heroTiles } from "@/lib/content";
import { sectionIds, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ColorBar } from "@/components/ui/ColorBar";
import { AnimatedImage } from "@/components/ui/AnimatedImage";

const ease = [0.2, 0.7, 0.2, 1] as const;

const columnConfig = [
  { anim: "animate-marquee-y", duration: 40, offset: "pt-0", heights: ["h-[300px]", "h-[240px]", "h-[270px]"] },
  { anim: "animate-marquee-y-reverse", duration: 46, offset: "pt-16", heights: ["h-[250px]", "h-[300px]", "h-[230px]"] },
  { anim: "animate-marquee-y", duration: 44, offset: "pt-5", heights: ["h-[270px]", "h-[230px]", "h-[300px]"] },
];

const avatars = [
  { ini: "AK", bg: "bg-coral text-white" },
  { ini: "OO", bg: "bg-sky text-forest" },
  { ini: "DA", bg: "bg-sun text-forest" },
];

function TileColumn({ tiles, index }: { tiles: MediaAsset[]; index: number }) {
  const cfg = columnConfig[index]!;
  const loop = [...tiles, ...tiles];
  return (
    <div className={cn(cfg.offset, index === 2 && "hidden sm:block")}>
      <ul
        className={cn("flex flex-col gap-4", cfg.anim)}
        style={{ ["--marquee-duration" as string]: `${cfg.duration}s` }}
      >
        {loop.map((tile, i) => (
          <li
            key={`${tile.caption}-${i}`}
            className={cn("group relative", cfg.heights[i % cfg.heights.length])}
            aria-hidden={i >= tiles.length ? true : undefined}
          >
            <AnimatedImage
              media={tile}
              className="absolute inset-0 rounded-sm"
              sizes="(min-width: 1024px) 200px, 33vw"
              artVariant={0}
              figure={78}
              decorative={i >= tiles.length}
              showCaption
              captionClassName="bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap"
              preload={index === 0 && i === 0}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HeroSection() {
  const [paused, setPaused] = useState(false);
  const { scrollY } = useScroll();
  // Gentle parallax: the gallery drifts slower than the page.
  const galleryY = useTransform(scrollY, [0, 800], [0, 80]);
  const ringY = useTransform(scrollY, [0, 800], [0, -120]);

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white text-forest">
      <motion.div
        aria-hidden="true"
        style={{ y: ringY }}
        className="pointer-events-none absolute -top-36 left-[34%] size-[420px] rounded-full border-[70px] border-leaf/[0.10]"
      />
      <div className="relative mx-auto flex max-w-[1240px] flex-col gap-12 px-4 sm:px-6 lg:flex-row lg:items-center">
        {/* Copy */}
        <div className="min-w-0 flex-1 pb-4 lg:pb-[72px]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-block rounded-full bg-wash px-3.5 py-1.5 text-[13px] font-medium text-brand"
          >
            {siteConfig.tagline}
          </motion.p>
          <h1
            id="hero-title"
            className="mt-6 text-[clamp(40px,5.4vw,68px)] font-bold leading-[1.08] tracking-[-0.02em]"
          >
            {["Beyond The", "School Wall."].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <ColorBar className="mt-6" />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
            className="mt-6 max-w-[520px] text-lg leading-[1.65] text-ink-muted"
          >
            Raising the King’s seed into visionary problem solvers, creative builders, and transformative leaders
            equipped for real-world mastery beyond the classroom.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease }}
            className="mt-8 flex flex-wrap gap-3.5"
          >
            <ButtonLink href={`#${sectionIds.schools}`} arrow>
              Bring us to your School
            </ButtonLink>
            <a
              href={siteConfig.contact.youtubeUrl}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-brand px-5 text-sm font-semibold text-brand hover:bg-wash"
            >
              <CirclePlay aria-hidden="true" className="size-[18px]" />
              Watch Live Classes
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex items-center gap-3.5"
          >
            <div className="flex" aria-hidden="true">
              {avatars.map((a, i) => (
                <span
                  key={a.ini}
                  className={cn(
                    "grid size-[42px] place-items-center rounded-full border-[3px] border-white text-[13px] font-semibold",
                    a.bg,
                    i > 0 && "-ml-3",
                  )}
                >
                  {a.ini}
                </span>
              ))}
              <span className="-ml-3 grid size-[42px] place-items-center rounded-full border-[3px] border-white bg-leaf text-xs font-semibold text-forest">
                800+
              </span>
            </div>
            <p className="text-sm leading-snug text-ink-muted">
              <strong className="text-base text-forest">800+ students</strong>
              <br />
              impacted nationwide
            </p>
          </motion.div>
        </div>

        {/* Animated portrait columns */}
        <motion.div
          style={{ y: galleryY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="relative min-w-0 flex-1"
          data-paused={paused}
        >
          <div
            role="group"
            aria-label="Learning across our pillars"
            className="mask-fade-y grid h-[440px] grid-cols-2 gap-2 overflow-hidden sm:h-[560px] sm:grid-cols-2 lg:h-[640px]"
          >
            {heroTiles.map((tiles, i) => (
              <TileColumn key={i} tiles={tiles} index={i} />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? "Play image animation" : "Pause image animation"}
            className="absolute bottom-6 right-2 inline-flex size-11 items-center justify-center rounded-full bg-night/70 text-white backdrop-blur hover:bg-night motion-reduce:hidden"
          >
            {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
