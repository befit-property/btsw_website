/** Brand accent keys. Each maps to a colour token in globals.css. */
export type Tone = "leaf" | "coral" | "sky" | "sun" | "sage";

/**
 * An image slot. `src` is optional: until real photography is added to
 * /public/images, components render a branded, art-directed placeholder in
 * the slot's `tone`, so layouts never break and nothing links to a missing file.
 */
export interface MediaAsset {
  src?: string;
  alt: string;
  tone: Tone;
  /** Short caption shown on gallery frames. */
  caption?: string;
}

export interface NavChild {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface Program {
  num: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  media: MediaAsset;
}

export interface Track {
  name: string;
  tone: Tone;
  summary: string;
  media: MediaAsset;
}

export interface Game {
  title: string;
  badge: string;
  format: string;
  duration: string;
  price: string;
  tone: Tone;
}

export interface SchoolProgram {
  id: string;
  label: string;
  lab: string;
  headline: string;
  body: string;
  deliverables: string[];
  media: MediaAsset;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  tone: Tone;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "whatsapp" | "youtube" | "telegram" | "email";
}
