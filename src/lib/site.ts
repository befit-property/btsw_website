import type { NavItem, SocialLink } from "@/types";

/**
 * Site-wide configuration. Public contact details come from the approved
 * design; optional URLs come from NEXT_PUBLIC_* variables (see .env.example).
 * Nothing here is secret — NEXT_PUBLIC_* values are bundled into the client.
 */

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2349016498377";
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "beyondtheschoolwallng@gmail.com";

export const siteConfig = {
  name: "Beyond The School Wall",
  shortName: "BTSW",
  tagline: "Where Learning Meets Possibilities",
  description:
    "Raising visionary problem solvers, creative builders and transformative leaders equipped for real-world mastery beyond the classroom.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  copyrightYear: 2026,
  contact: {
    whatsappDisplay: "+234 901 649 8377",
    whatsappNumber: WHATSAPP_NUMBER,
    email: CONTACT_EMAIL,
    youtubeHandle: "@beyondtheschoolwall",
    youtubeUrl: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://www.youtube.com/@beyondtheschoolwall",
    telegramUrl: process.env.NEXT_PUBLIC_TELEGRAM_URL || "",
  },
  /** Student portal / login. Hidden from the UI until a URL is configured. */
  portalUrl: process.env.NEXT_PUBLIC_PORTAL_URL || "",
} as const;

/** A WhatsApp chat link with a pre-filled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** A mailto link with a subject line. */
export function mailtoLink(subject: string): string {
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}`;
}

/** In-page anchors. Every nav target below exists on the homepage. */
export const sectionIds = {
  programs: "programs",
  philosophy: "philosophy",
  competition: "junior-workspace",
  simulations: "simulations",
  gallery: "gallery",
  schools: "for-schools",
  testimonials: "testimonials",
  getStarted: "get-started",
  contact: "contact",
} as const;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Programs",
    href: "/programs",
    children: [
      {
        label: "Junior Skill Hut",
        href: "/programs/junior-skill-hut",
        description: "Introducing students to Trade, Business and Design skills",
      },
      {
        label: "The Magnet School",
        href: "/programs/the-magnet-school",
        description: "Industry discovery and preparatory school for young adults",
      },
      {
        label: "Cash On Campus",
        href: "/programs/cash-on-campus",
        description: "For student entrepreneurs across campuses",
      },
      {
        label: "Simulation Training Games for Students",
        href: "/simulations",
        description: "Practise real decisions in virtual and tabletop games",
      },
    ],
  },
  { label: "For Schools", href: "/bring-your-school" },
  {
    label: "Simulations & Games",
    href: "/simulations",
    children: [
      {
        label: "Simulation Games for Students",
        href: "/simulations",
        description: "Virtual labs, tabletop boards and hybrid council games",
      },
      {
        label: "Mobile Simulation Games",
        href: "/simulations/game-recommendations",
        description: "Top-rated app games for real skills",
      },
      {
        label: "Tabletop Store",
        href: "/simulations/tabletop-games",
        description: "Official board games and chess sets",
      },
    ],
  },
  {
    label: "Events",
    href: "/events",
    children: [
      // TODO: replace these with the real event links. /events and /competition are not built yet.
      { label: "The Prefect Conference", href: "/events" },
      { label: "BTSW Annual Competition", href: "/competition" },
      { label: "African Student Convention", href: "/events" },
    ],
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: `WhatsApp · ${siteConfig.contact.whatsappDisplay}`,
    href: whatsappLink("Hello BTSW, I'd like to learn more."),
    icon: "whatsapp",
  },
  { label: `YouTube · ${siteConfig.contact.youtubeHandle}`, href: siteConfig.contact.youtubeUrl, icon: "youtube" },
  ...(siteConfig.contact.telegramUrl
    ? [{ label: "Telegram", href: siteConfig.contact.telegramUrl, icon: "telegram" as const }]
    : []),
  { label: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, icon: "email" },
];
