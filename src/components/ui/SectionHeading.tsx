import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Colour scheme of the surrounding section. */
  surface?: "light" | "dark";
  id?: string;
  className?: string;
  titleClassName?: string;
}

/** Eyebrow + display title + optional intro, as used across the design. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  surface = "light",
  id,
  className,
  titleClassName,
}: SectionHeadingProps) {
  const dark = surface === "dark";
  return (
    <Reveal className={className}>
      <p
        className={cn(
          "text-[30px] font-bold uppercase text-center tracking-[0.12em]",
          dark ? "text-mint" : "text-brand",
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "mt-3 text-[clamp(30px,3.4vw,44px)] font-bold leading-[1.15] tracking-[-0.01em]",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-4 text-base leading-[1.7]", dark ? "text-on-dark" : "text-ink-muted")}>{intro}</p>
      )}
    </Reveal>
  );
}
