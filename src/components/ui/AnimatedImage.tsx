"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { MediaAsset } from "@/types";
import { cn } from "@/lib/utils";
import { MediaArt } from "@/components/ui/MediaArt";

interface AnimatedImageProps {
  media: MediaAsset;
  className?: string;
  /** Responsive `sizes` hint for next/image. */
  sizes?: string;
  /** Scale the image up when an ancestor with the `group` class is hovered. */
  hoverZoom?: boolean;
  /** Wipe the frame open (clip-path) when it first scrolls into view. */
  reveal?: boolean;
  /** Slow Ken Burns settle on mount — for hero/showcase frames. */
  kenBurns?: boolean;
  /** Preload: use for the above-the-fold LCP image only. */
  preload?: boolean;
  /** Show `media.caption` as a pill. */
  showCaption?: boolean;
  captionClassName?: string;
  artVariant?: 0 | 1 | 2 | 3;
  figure?: number;
  /** Treat as decoration (empty alt) when the surrounding text already says it. */
  decorative?: boolean;
}

/**
 * The single image primitive for the site. Renders an optimised next/image
 * when `media.src` is set, otherwise the branded MediaArt placeholder, and
 * layers on reveal / Ken Burns / hover-zoom motion. All motion is transform
 * or clip-path based and is reduced via MotionConfig for users who ask.
 */
export function AnimatedImage({
  media,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  hoverZoom = true,
  reveal = false,
  kenBurns = false,
  preload = false,
  showCaption = false,
  captionClassName,
  artVariant = 0,
  figure,
  decorative = false,
}: AnimatedImageProps) {
  const inner = (
    <motion.div
      className={cn(
        "absolute inset-0",
        hoverZoom &&
          "transition-transform duration-1000 ease-out-soft group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
      )}
    >
      <motion.div
        className="absolute inset-0"
        initial={kenBurns ? { scale: 1.14 } : false}
        animate={kenBurns ? { scale: 1 } : undefined}
        transition={{ duration: 7, ease: "easeOut" }}
      >
        {media.src ? (
          <Image
            src={media.src}
            alt={decorative ? "" : media.alt}
            fill
            sizes={sizes}
            preload={preload}
            className="object-cover"
          />
        ) : (
          <MediaArt tone={media.tone} variant={artVariant} figure={figure} />
        )}
      </motion.div>
    </motion.div>
  );

  return (
    <motion.div
      // Callers may position the frame absolutely; otherwise it is the containing block.
      className={cn(!/\b(absolute|fixed)\b/.test(className ?? "") && "relative", "overflow-hidden", className)}
      role={!media.src && !decorative ? "img" : undefined}
      aria-label={!media.src && !decorative ? media.alt : undefined}
      initial={reveal ? { clipPath: "inset(12% 12% 12% 12% round 24px)", opacity: 0.4 } : false}
      whileInView={
        reveal
          ? // Drop the clip once open so frame shadows and borders aren't cut off.
            { clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1, transitionEnd: { clipPath: "none" } }
          : undefined
      }
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {inner}
      {showCaption && media.caption && (
        <span
          className={cn(
            "absolute rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-forest",
            captionClassName ?? "bottom-4 left-4",
          )}
        >
          {media.caption}
        </span>
      )}
    </motion.div>
  );
}
