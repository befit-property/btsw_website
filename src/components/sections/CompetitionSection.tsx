"use client";

import { useRef, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { tracks } from "@/lib/content";
import { sectionIds, whatsappLink } from "@/lib/site";
import { cn, toneHex } from "@/lib/utils";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { AnimatedImage } from "@/components/ui/AnimatedImage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const INTERVAL_MS = 6000;

/**
 * Inter Junior Skill Hut Competition: a tab list of five tracks driving a
 * cinematic, cross-fading stage. Auto-advances every 6s with a progress
 * rule; pausable, keyboard-operable (arrow keys) and static for users who
 * prefer reduced motion.
 */
export function CompetitionSection() {
  const reduce = useReducedMotion();
  const { index, select, paused, setPaused, cycle } = useAutoAdvance({
    count: tracks.length,
    intervalMs: INTERVAL_MS,
    initiallyPaused: !!reduce,
  });
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = tracks[index]!;
  const autoplay = !paused && !reduce;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    };
    let next: number | null = null;
    if (e.key in keys) next = (index + keys[e.key]! + tracks.length) % tracks.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = tracks.length - 1;
    if (next === null) return;
    e.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id={sectionIds.competition}
      aria-labelledby="competition-title"
      className="relative overflow-hidden bg-forest py-24 text-white lg:py-[120px]"
    >
      <Container className="flex flex-col gap-14 lg:flex-row lg:items-stretch">
        <div className="flex min-w-0 flex-col lg:flex-[1_1_400px]">
          <SectionHeading
            id="competition-title"
            surface="dark"
            eyebrow="Project Lumina • Inter Junior Skill Hut"
            title="Beyond the School wall Annual Competition for Middle & High School Students"
            titleClassName="text-[clamp(28px,3.2vw,42px)]"
            intro="Build, challenge and excel across five high-impact tracks — with real-world project portfolios, interactive sandboxes, and certified competition recognition."
          />

          <div
            role="tablist"
            aria-label="Competition tracks"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="mt-7 flex flex-col"
          >
            {tracks.map((track, i) => {
              const selected = i === index;
              return (
                <button
                  key={track.name}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`track-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="track-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  className="w-full border-t border-white/[0.12] py-4 text-left"
                >
                  <span
                    className={cn(
                      "flex items-center gap-4 transition-opacity duration-300",
                      selected ? "opacity-100" : "opacity-60 hover:opacity-90",
                    )}
                  >
                    <span className="w-7 font-display text-[13px] text-mint">0{i + 1}</span>
                    <span className="font-display text-[19px] font-semibold">{track.name}</span>
                  </span>
                  <span className="mt-3 block h-0.5 overflow-hidden bg-white/[0.08]">
                    {selected && (
                      <motion.span
                        key={cycle}
                        className="block h-0.5 origin-left"
                        style={{ backgroundColor: toneHex[track.tone] }}
                        initial={{ scaleX: autoplay ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: autoplay ? INTERVAL_MS / 1000 : 0, ease: "linear" }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <ButtonLink
              href={whatsappLink("Hello BTSW, please notify me when the Inter Junior Skill Hut Competition opens.")}
              className="gap-2.5"
            >
Register as a Student
              <span className="rounded-full bg-sun px-2 py-0.5 text-[11px] text-forest">Soon</span>
            </ButtonLink>
            <ButtonLink href={`#${sectionIds.schools}`} variant="outline">
              Enroll Your School
            </ButtonLink>
          </div>
        </div>

        {/* Cinematic stage */}
        <div
          id="track-panel"
          role="tabpanel"
          aria-labelledby={`track-tab-${index}`}
          className="relative min-h-[420px] min-w-0 overflow-hidden rounded-3xl bg-night sm:min-h-[520px] lg:min-h-[560px] lg:flex-[1.3_1_480px]"
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={active.name}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
            >
              <AnimatedImage
                media={active.media}
                className="absolute inset-0"
                hoverZoom={false}
                kenBurns
                artVariant={3}
                figure={46}
                sizes="(min-width: 1024px) 680px, 100vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgba(10,31,24,0.92))] p-6 sm:p-9">
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-[13px] font-semibold tracking-[0.1em] text-mint"
                >
                  TRACK 0{index + 1} / 0{tracks.length}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.7 }}
                  className="mt-2 font-display text-[clamp(28px,3vw,40px)] font-bold"
                >
                  {active.name}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.55, duration: 0.7 }}
                  className="mt-2 max-w-md text-[15px] leading-relaxed text-on-dark"
                >
                  {active.summary}
                </motion.p>
              </div>
            </motion.div>
          </AnimatePresence>

          {!reduce && (
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-pressed={paused}
              aria-label={paused ? "Resume track rotation" : "Pause track rotation"}
              className="absolute right-4 top-4 z-10 inline-flex size-11 items-center justify-center rounded-full bg-night/60 text-white backdrop-blur hover:bg-night"
            >
              {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
            </button>
          )}
        </div>
      </Container>
    </section>
  );
}
