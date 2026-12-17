"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { galleryFrames } from "@/lib/content";
import { sectionIds } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { AnimatedImage } from "@/components/ui/AnimatedImage";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const frameVariants = [0, 1, 2, 3] as const;

function Frame({ index }: { index: number }) {
  const media = galleryFrames[index]!;
  const tall = index % 2 === 1;
  return (
    <figure className="group relative flex-none snap-center">
      <AnimatedImage
        media={media}
        reveal
        className={cn(
          "rounded-3xl",
          // Alternating proportions give the strip a cinematic, edited rhythm.
          tall
            ? "h-[380px] w-[280px] sm:h-[460px] sm:w-[340px] lg:h-[46vh] lg:w-[34vw] lg:max-w-[460px]"
            : "h-[300px] w-[78vw] max-w-[520px] sm:h-[380px] lg:h-[38vh] lg:w-[46vw] lg:max-w-[720px]",
        )}
        sizes="(min-width: 1024px) 46vw, 80vw"
        artVariant={frameVariants[index % 4]}
        figure={tall ? 64 : 38}
      />
      <figcaption className="mt-4 flex items-baseline gap-3 text-white">
        <span className="font-display text-sm text-mint">{String(index + 1).padStart(2, "0")}</span>
        <span className="font-display text-lg font-semibold">{media.caption}</span>
      </figcaption>
    </figure>
  );
}

/**
 * "Inside the Wall" — a cinematic, horizontally travelling gallery. On large
 * screens the section pins while vertical scroll drives the strip sideways
 * (smoothed with a spring). On touch / small screens, and for reduced
 * motion, it is a native swipeable, snap-scrolling strip.
 */
export function GallerySection() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reduce = useReducedMotion();
  const pinned = isDesktop && !reduce;

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    if (!pinned || !trackRef.current) return;
    const track = trackRef.current;
    // Measure to the last frame's edge plus end padding (scrollWidth omits
    // trailing padding on flex containers in some browsers).
    const measure = () => {
      const last = track.lastElementChild as HTMLElement | null;
      if (!last) return;
      const end = last.offsetLeft + last.offsetWidth + parseFloat(getComputedStyle(track).paddingRight);
      setDistance(Math.max(0, end - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 72px", "end end"] });
  const rawX = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const x = useSpring(rawX, { stiffness: 120, damping: 30, mass: 0.4 });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id={sectionIds.gallery}
      aria-labelledby="gallery-title"
      className="relative bg-night text-white"
      style={pinned ? { height: `calc(100dvh - 72px + ${distance}px)` } : undefined}
    >
      <div className={cn(pinned ? "sticky top-[72px] flex P-10 flex-col justify-center overflow-hidden py-24" : "py-24")}>
        <Container className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-8">
          <SectionHeading
            id="gallery-title"
            surface="dark"
            eyebrow="Inside the Wall"
            title="Learning you can see, touch and test."
            intro="Workshops, labs, tournaments and pitch days — a look at where theory becomes real-world execution."
            className="max-w-[640px]"
          />
          {pinned && (
            <div aria-hidden="true" className="h-0.5 w-40 overflow-hidden rounded bg-white/10">
              <motion.div className="h-full origin-left bg-mint" style={{ scaleX: progress }} />
            </div>
          )}
        </Container>

        <motion.div
          ref={trackRef}
          style={pinned ? { x } : undefined}
          className={cn(
            "flex items-end gap-6 px-4 sm:px-6 lg:gap-10 lg:px-[max(24px,calc((100vw-1240px)/2+24px))]",
            !pinned && "snap-x snap-mandatory overflow-x-auto pb-4 [scrollbar-width:thin]",
          )}
          {...(!pinned ? { tabIndex: 0, role: "region", "aria-label": "Gallery — scroll sideways" } : {})}
        >
          {galleryFrames.map((_, i) => (
            <Frame key={i} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
