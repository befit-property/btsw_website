import type { Tone } from "@/types";

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Initials from a name: "Floral College" → "FC". */
export function initials(name: string, max = 2): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0]!.toUpperCase())
    .slice(0, max)
    .join("");
}

/** Static Tailwind classes per tone (kept literal so Tailwind can see them). */
export const toneBg: Record<Tone, string> = {
  leaf: "bg-leaf",
  coral: "bg-coral",
  sky: "bg-sky",
  sun: "bg-sun",
  sage: "bg-sage",
};

export const toneHex: Record<Tone, string> = {
  leaf: "#2DBE6C",
  coral: "#F25A5A",
  sky: "#1DB4EE",
  sun: "#FFC93C",
  sage: "#8FD3B6",
};
