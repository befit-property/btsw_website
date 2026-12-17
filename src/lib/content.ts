import type {
  Game,
  MediaAsset,
  Program,
  SchoolProgram,
  Stat,
  Testimonial,
  Track,
} from "@/types";
import { sectionIds } from "@/lib/site";

/*
 * Homepage copy and image slots. Copy is taken from the approved design.
 *
 * Photography: every `media` entry may take a `src` (e.g. "/images/hero-robotics.jpg").
 * Until one is set, a branded placeholder renders in the slot's tone.
 * See /public/images/README.md for the full shot list.
 */

export const heroTiles: MediaAsset[][] = [
  [
    { tone: "leaf", alt: "Students building a robot", caption: "STEM & Robotics" },
    { tone: "coral", alt: "Student sewing a garment", caption: "Trade & Fashion Craft" },
    { tone: "sage", alt: "Student leading a team discussion", caption: "Leadership Architecture" },
  ],
  [
    { tone: "sky", alt: "Students working on laptops", caption: "Applied AI & Tech" },
    { tone: "sun", alt: "Students playing a strategy board game", caption: "Simulations & Strategy" },
    { tone: "leaf", alt: "Student soldering a circuit board", caption: "STEM & Robotics" },
  ],
  [
    { tone: "sage", alt: "Student presenting to peers", caption: "Leadership Architecture" },
    { tone: "coral", alt: "Students designing textile patterns", caption: "Trade & Fashion Craft" },
    { tone: "sky", alt: "Student training a computer model", caption: "Applied AI & Tech" },
  ],
];

export const stats: Stat[] = [
  { value: 800, suffix: "+", label: "Students impacted" },
  { value: 8, label: "Partner schools in Lagos" },
  { value: 4, label: "Learning pillars" },
  { value: 8, label: "Live Simulation Training Games for Studentss" },
];

export const programs: Program[] = [
  {
    num: "01",
    eyebrow: "Secondary School Flagship",
    title: "The Magnet School",
    description:
      "An Industry & Marketplace preparatory school for young professionals, built around 3 unique solutions.",
    href: `#${sectionIds.schools}`,
    media: { tone: "leaf", alt: "Secondary school students in a workshop" },
  },
  {
    num: "02",
    eyebrow: "Financial Intelligence",
    title: "Cash On Campus",
    description: "A training and mentorship program raising student entrepreneurs across African schools.",
    href: `#${sectionIds.schools}`,
    media: { tone: "sun", alt: "Student entrepreneurs at a market stall" },
  },
  {
    num: "03",
    eyebrow: "Junior Accelerator · Ages 9–18",
    title: "Junior Skill Hut",
    description:
      "Foundational starter courses in practical trade skills and technical & technological adaptive skills.",
    href: `#${sectionIds.competition}`,
    media: { tone: "sky", alt: "Junior students learning a technical skill" },
  },
  {
    num: "04",
    eyebrow: "Cognitive Sports & Strategy",
    title: "Simulation Training Games for Students",
    description:
      "Mental strength, business acumen, leadership and decision-making through board, tabletop & virtual games.",
    href: `#${sectionIds.simulations}`,
    media: { tone: "coral", alt: "Students concentrating over a chess board" },
  },
];

export const philosophy = {
  eyebrow: "Our Philosophy",
  title: "Why Traditional School Isn’t Enough.",
  body: "The modern world moves at exponential speed, yet classroom curricula remain rooted in industrial-age memorization. Certificates alone no longer guarantee survival, let alone influence.",
  points: [
    {
      icon: "lightbulb" as const,
      title: "We groom human resourcefulness",
      body: "Bridging the critical gap between academic theory and real-world execution.",
    },
    {
      icon: "target" as const,
      title: "Built for the 21st century and beyond",
      body: "Preparing students with the strategic tools needed to lead, build and earn.",
    },
  ],
  media: [
    { tone: "sky", alt: "A student leading a class session", caption: "Student-led sessions" },
    { tone: "sun", alt: "A student explaining a plan on a whiteboard", caption: "Thinking out loud" },
  ] satisfies MediaAsset[],
};

export const tracks: Track[] = [
  {
    name: "Artificial Intelligence",
    tone: "sky",
    summary: "Prompting, data thinking and building useful AI-powered projects.",
    media: { tone: "sky", alt: "Students experimenting with an AI tool" },
  },
  {
    name: "Gaming & Strategy",
    tone: "sun",
    summary: "Game theory, planning under pressure and competitive strategy.",
    media: { tone: "sun", alt: "Students mid-game at a strategy table" },
  },
  {
    name: "Design & Art",
    tone: "coral",
    summary: "Visual storytelling, product design and creative portfolios.",
    media: { tone: "coral", alt: "A student sketching a design" },
  },
  {
    name: "Creative Writing",
    tone: "leaf",
    summary: "Persuasive writing, storytelling and publishing original work.",
    media: { tone: "leaf", alt: "A student writing in a notebook" },
  },
  {
    name: "Public Speaking",
    tone: "sage",
    summary: "Pitching, debate and confident communication on stage.",
    media: { tone: "sage", alt: "A student speaking to an audience" },
  },
];

export const featuredSimulation = {
  badge: "Most Popular",
  rating: "4.9",
  reviews: "184 reviews",
  duration: "45 Minutes",
  price: "Free",
  title: "Lagos Hustle Arena: Commercial Negotiation",
  body: "Face realistic Nigerian distributor actors and dynamic AI dialogue. Defend profit margins and close high-stakes contracts without depleting capital.",
  media: { tone: "coral", alt: "Students negotiating across a table" } satisfies MediaAsset,
};

export const games: Game[] = [
  { title: "Strategic Tabletop Chess & Spatial Defense", badge: "Flagship Chess", format: "Tabletop", duration: "60 min", price: "₦5,000", tone: "leaf" },
  { title: "Cold-Chain AgroTech Logistics Board", badge: "Strategy Kit", format: "Tabletop", duration: "75 min", price: "₦12,500 / team", tone: "sun" },
  { title: "Diplomatic Coalition & Treaty Table", badge: "Leadership Lab", format: "Council", duration: "90 min", price: "Free", tone: "sky" },
  { title: "The Lagos Supply Chain & Crisis Command", badge: "High Stakes", format: "Virtual", duration: "2 hrs", price: "₦7,500 / syndicate", tone: "coral" },
  { title: "The Skeptical Director Board Pitch", badge: "Executive Sim", format: "Roleplay", duration: "40 min", price: "Free", tone: "sage" },
  { title: "Neuro-Cognitive Velocity Sprint", badge: "Speed Run", format: "Browser", duration: "30 min", price: "Free", tone: "sky" },
  { title: "Grandmaster Spatial Tactics & Rapid Blitz", badge: "Tournament", format: "Tabletop", duration: "45 min", price: "₦3,500", tone: "sun" },
];

/** Cinematic gallery frames ("Inside the Wall"). */
export const galleryFrames: MediaAsset[] = [
  { tone: "leaf", alt: "Students assembling a robot", caption: "Robotics bench" },
  { tone: "coral", alt: "A fashion craft studio session", caption: "Fashion craft studio" },
  { tone: "sun", alt: "A strategy game tournament", caption: "Strategy tournament" },
  { tone: "sky", alt: "Students coding together", caption: "Applied AI lab" },
  { tone: "sage", alt: "A student pitching to a panel", caption: "Pitch day" },
  { tone: "leaf", alt: "A student enterprise fair", caption: "Venture exhibition" },
];

export const schoolPrograms: SchoolProgram[] = [
  {
    id: "business",
    label: "Student Business School",
    lab: "Business & Commercial Lab",
    headline:
      "Equip your students to launch real enterprises, build business models & master commercial negotiation.",
    body: "Students learn foundational micro-economics, unit economics, market validation, supply chain inventory, and sales pitch frameworks.",
    deliverables: [
      "Business Model Canvas & Product Market Validation",
      "Budgeting, Cash Flow Management & Unit Economics",
      "Commercial Pitching & Stakeholder Negotiation",
      "Annual School Venture Exhibition & Student Enterprise Fair",
    ],
    media: { tone: "sky", alt: "Students running a business simulation" },
  },
  {
    id: "trade",
    label: "Trade & Technical Skills",
    lab: "Trade & Craft Workshop",
    headline: "Give students hands-on trade and technical skills they can earn from — long before graduation.",
    body: "Facilitated workshops in practical crafts and technical skills, paired with costing, pricing and quality standards for real customers.",
    deliverables: [
      "Guided practical skill modules with student toolkits",
      "Product costing, pricing & quality control",
      "Portfolio of finished, market-ready work",
      "Showcase at the Student Enterprise Fair",
    ],
    media: { tone: "coral", alt: "Students in a hands-on craft workshop" },
  },
  {
    id: "ai",
    label: "AI & Digital Business",
    lab: "Applied Technology Lab",
    headline: "Prepare students to build, automate and sell with modern digital and AI tools.",
    body: "Students apply AI and digital tools to real problems — from research and content to simple automations and online storefronts.",
    deliverables: [
      "Responsible, practical use of AI tools",
      "Digital storefronts & online customer journeys",
      "Workflow automation mini-projects",
      "Applied technology portfolio project",
    ],
    media: { tone: "leaf", alt: "Students building a digital product" },
  },
];

export const partnerSchools: string[] = [
  "Floral College",
  "EnnyDave College",
  "Victory School International",
  "Zenith International School",
  "The Hill Private School",
  "Nature Trail School",
  "Isaac Newton School",
  "Kelsther International School",
];

export const testimonials: Testimonial[] = [
  {
    quote: "BTSW gave me the exact digital ecosystem blueprint my brand needed to scale beyond local boundaries.",
    name: "Tunde A.",
    role: "Creative Director",
    tone: "sun",
  },
  {
    quote:
      "The Mental Application Study changed how I approach problem-solving. It’s not just school; it’s a profound mindset shift.",
    name: "Chioma O.",
    role: "Tech Founder",
    tone: "sage",
  },
  {
    quote:
      "Finally, an organization that understands the gap between Nigerian education and the global market demands.",
    name: "Ibrahim K.",
    role: "Entrepreneur",
    tone: "sky",
  },
];

export const testimonialPortrait: MediaAsset = { tone: "sun", alt: "Portrait of a BTSW student" };
