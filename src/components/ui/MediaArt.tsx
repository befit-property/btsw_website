import type { Tone } from "@/types";
import { cn, toneBg } from "@/lib/utils";

interface MediaArtProps {
  tone: Tone;
  /** Varies the light-orb position so neighbouring frames don't look identical. */
  variant?: 0 | 1 | 2 | 3;
  /** Width of the figure as a % of the frame. */
  figure?: number;
  className?: string;
}

const orbPositions = [
  "-left-[55%] top-[38%] w-[150%]",
  "-right-[50%] -top-[30%] w-[120%]",
  "-left-[20%] -bottom-[45%] w-[90%]",
  "-right-[25%] -top-[25%] w-[90%]",
];

/**
 * Branded, art-directed stand-in for photography: a tone wash, a soft light
 * orb, a figure silhouette, cinematic shading and film grain. Rendered when a
 * MediaAsset has no `src` yet. Purely decorative (aria-hidden).
 */
export function MediaArt({ tone, variant = 0, figure = 56, className }: MediaArtProps) {
  return (
    <div aria-hidden="true" className={cn("absolute inset-0 overflow-hidden", toneBg[tone], className)}>
      <div className={cn("absolute aspect-square rounded-full bg-white/20", orbPositions[variant])} />
      <svg
        viewBox="0 0 200 240"
        className="absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{ width: `${figure}%` }}
      >
        <circle cx="100" cy="82" r="42" fill="rgba(14,42,33,0.30)" />
        <path d="M18 240c0-58 37-100 82-100s82 42 82 100z" fill="rgba(14,42,33,0.30)" />
      </svg>
      {/* Cinematic grade: top light, bottom shadow, edge vignette. */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.10)_0%,transparent_35%,rgba(10,31,24,0.28)_100%)]" />
      <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(10,31,24,0.25)]" />
      <div className="film-grain absolute inset-0" />
    </div>
  );
}
