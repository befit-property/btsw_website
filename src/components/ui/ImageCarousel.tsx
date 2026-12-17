"use client";

import { useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageCarouselProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  getKey: (item: T, index: number) => string;
  /** Seconds per full loop. */
  durationS?: number;
  /** Accessible name for the region. */
  label: string;
  /** Show a pause/play control (WCAG 2.2.2). */
  controls?: boolean;
  surface?: "light" | "dark";
  className?: string;
  trackClassName?: string;
}

/**
 * Auto-moving horizontal carousel. The list is rendered twice and translated
 * by -50% in a CSS loop, so the motion is seamless and runs off the main
 * thread. Hover/focus pauses it; an optional button pauses it for good.
 * With reduced motion the loop stops and the track becomes a native
 * horizontally scrollable list (duplicates hidden).
 */
export function ImageCarousel<T>({
  items,
  renderItem,
  getKey,
  durationS = 45,
  label,
  controls = false,
  surface = "light",
  className,
  trackClassName,
}: ImageCarouselProps<T>) {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label={label} className={cn("relative", className)} data-paused={paused}>
      <div className="marquee-pausable mask-fade-x overflow-hidden motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
        <ul
          className={cn("animate-marquee-x flex w-max", trackClassName)}
          style={{ ["--marquee-duration" as string]: `${durationS}s` }}
        >
          {items.map((item, i) => (
            <li key={getKey(item, i)} className="flex-none">
              {renderItem(item, i)}
            </li>
          ))}
          {/* Duplicate set for the seamless loop; hidden from assistive tech. */}
          {items.map((item, i) => (
            <li
              key={`dup-${getKey(item, i)}`}
              className="flex-none motion-reduce:hidden"
              aria-hidden="true"
              inert
            >
              {renderItem(item, i)}
            </li>
          ))}
        </ul>
      </div>
      {controls && (
        <div className="mt-2 flex justify-end px-4 sm:px-6 motion-reduce:hidden">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors",
              surface === "dark"
                ? "text-on-dark hover:bg-white/10 hover:text-white"
                : "text-ink-muted hover:bg-mist hover:text-forest",
            )}
          >
            {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
            {paused ? "Play" : "Pause"} carousel
          </button>
        </div>
      )}
    </section>
  );
}
