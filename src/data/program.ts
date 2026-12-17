export const WHATSAPP_URL = 'https://wa.me/2349016498377';

export type Track = 'Trade' | 'Business' | 'Design';

export type Course = {
  id: string;
  title: string;
  track: Track;
  ages: string;
  summary: string;
  outcomes: string[];
  trailerYoutubeId?: string; // add when the trailer is uploaded
};

export const JUNIOR = {
  slug: 'junior-skill-hut',
  title: 'The Junior Skill Hut',
  eyebrow: 'Flagship program · Ages 9–18',
  intro:
    'A digital learning ecosystem for secondary and middle school minds. Choose from starter courses in trade, business and design skills, and build real portfolio work before you finish school.',
    features: [
    "Hybrid pre-recorded modules",
    "Weekly live instructor workshops",
    "Interactive practice sandbox",
    "Parental consent enforced",
  ],
    trailerYoutubeId: undefined as string | undefined, // flagship trailer
  courses: [
    {
      id: 'trade-tech',
      title: 'Practical Trade & Technical Adaptive Skills',
      track: 'Trade',
      ages: 'Ages 9–18',
      summary: 'Hands-on starter training in tradecraft, hardware fabrication, workshop tools and technical problem solving.',
      outcomes: ['Workshop tools, materials & safety protocols', 'Design, assemble & test physical trade prototypes'],
    },
    {
      id: 'business',
      title: 'Student Business & Campus Entrepreneurship',
      track: 'Business',
      ages: 'Ages 12–18',
      summary: 'Business principles, personal budgeting, unit economics, venture creation and sales negotiation.',
      outcomes: ['Draft a Lean Business Model Canvas', 'Budgeting, cash-flow forecasting & unit pricing'],
    },
    {
      id: 'ai',
      title: 'Artificial Intelligence & Prompt Engineering',
      track: 'Design', // confirm track with owner
      ages: 'Ages 12–18',
      summary: 'Move from tech consumer to AI creator: neural networks, prompt architectures and custom AI assistants.',
      outcomes: ['Chain-of-thought & zero-shot prompting', 'Build and deploy a custom AI study tutor bot'],
    },
    {
      id: 'uiux',
      title: 'Design & Arts: Digital Aesthetics & UI/UX',
      track: 'Design',
      ages: 'Ages 12–18',
      summary: 'Visual balance, colour psychology and modern interface design in Figma.',
      outcomes: ['Visual hierarchy, spacing & type scales', 'Design mobile and desktop interfaces in Figma'],
    },
    {
      id: 'writing',
      title: 'Creative Writing & Narrative Architecture',
      track: 'Design', // confirm track with owner
      ages: 'Ages 9–16',
      summary: 'Stories and speeches that persuade: three-act arcs, sensory hooks, dialogue and rhetoric.',
      outcomes: ['"Show, don\'t tell" narrative prose', 'Multidimensional character profiles'],
    },
  ] satisfies Course[],
};

export type DetailProgram = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  duration: string;
  level: string;
  intake: string;
  develop: string[];
  syllabus: { label: string; title: string; lessons?: string[] }[];
  highlightsTitle?: string;
  highlights?: { title: string; body: string }[];
  grantNote?: string;
  grants?: { school: string; amount: string }[];
  campuses?: string[];
  images?: string[]; // optional photos: [hero1, hero2, hero3, develop-panel]
  ctaLabel: string;
};

export const DETAIL_PROGRAMS: DetailProgram[] = [
  {
    slug: "the-magnet-school",
    title: "The Magnet School",
    eyebrow: "Leadership & Character",
    summary:
      "The elite leadership track for high-level thinkers. We teach you to build platforms, organise people and command influence.",
    duration: "12 weeks · full cohort",
    level: "Advanced intellectual study",
    intake: "First Saturday of the next quarter",
    develop: [
      "Rigour & dialectic criticism",
      "Character architecture and ethics",
      "Social-capital mapping & networking",
      "Geopolitical and historical realities",
    ],
    syllabus: [
      {
        label: "Weeks 1–3",
        title: "The Self & Character Blueprint",
        lessons: [
          "Philosophical Stoicism · video · 8 min",
          "Ego & Blind Spots · reading · 4 min",
          "Frameworks of Personal Ethics · practice · 50 points",
        ],
      },
      { label: "Weeks 4–6", title: "The Art of Dialectic & Rhetoric" },
      { label: "Weeks 7–9", title: "Power, Networks & Platforms" },
      { label: "Weeks 10–12", title: "Capstone Assembly & Strategy" },
    ],
    ctaLabel: "Apply for next cohort",
  },
  {
    slug: "cash-on-campus",
    title: "Cash On Campus",
    eyebrow: "Financial & Tactical Intelligence",
    summary:
      "You don't need a million naira to start. Build mini businesses from campus demand, local arbitrage and community networks.",
    duration: "6 weeks · intensive bootcamp",
    level: "All levels welcome",
    intake: "Next live session on Saturday",
    develop: [
      "Low-overhead micro startup blueprints",
      "High-value service provision",
      "Budgeting & direct capital re-investment",
      "Real campus case studies with full numbers",
    ],
    syllabus: [
      { label: "Weeks 1–2", title: "Campus Demand & Arbitrage" },
      { label: "Weeks 3–4", title: "Service Package Design" },
      { label: "Weeks 5–6", title: "The Re-investment Engine" },
    ],
    highlightsTitle: "Why Cash On Campus?",
    highlights: [
      { title: "Student pain points", body: "Find bottlenecks in dorms, such as laundry backlogs and study scheduling." },
      { title: "Arbitrage logistics", body: "Connect bulk wholesalers to dorm blocks through group pre-sales." },
      { title: "Re-investment engines", body: "Separate personal savings from operating funds, then reinvest." },
      { title: "Business mentorship", body: "Alumni guidance, weekly live audits of sales, branding templates and access to micro partner funding." },
    ],
    grantNote:
      "Equity-free grants from ₦150,000 to over ₦1,000,000 for stock, service packaging or transport. Grants are disbursed quarterly after live pitch assessments.",
    grants: [
      { school: "Unilag Hostel Food Project", amount: "₦500,000" },
      { school: "FUTA Graphic Service Pack", amount: "₦250,000" },
      { school: "LASU Logistics Presell Delivery", amount: "₦350,000" },
    ],
    campuses: [
      "University of Lagos",
      "Lagos State University",
      "University of Ibadan",
      "Obafemi Awolowo University",
      "University of Nigeria, Nsukka",
      "Ahmadu Bello University",
      "Federal University of Technology, Akure",
    ],
    ctaLabel: "Join mentorship",
  },
  {
    slug: "the-mental-application-study",
    title: "The Mental Application Study",
    eyebrow: "Cognitive Performance Engineering",
    summary:
      "Overhaul how you think. Learn the models and frameworks used by history's greatest polymaths, commanders and product architects.",
    duration: "10 weeks · reading circle",
    level: "Very challenging",
    intake: "Registration by interview only",
    develop: [
      "Advanced mental modelling",
      "Cognitive focus & anti-distraction auditing",
      "Mental simulation playbooks",
      "Systems thinking & loop logic",
    ],
    syllabus: [
      { label: "Weeks 1–3", title: "Anti-Distraction Architectural Systems" },
      { label: "Weeks 4–6", title: "Mental Models & First Principles" },
      { label: "Weeks 7–8", title: "Systems Dynamics & Feedback Loops" },
      { label: "Weeks 9–10", title: "Stress Testing & Execution Psychology" },
    ],
    ctaLabel: "Request admission",
  },
  {
    slug: "crash-course",
    title: "Crash Course",
    eyebrow: "Rapid Skill Activation",
    summary:
      "No fluff, no filler, no 12-week lock-in. Download resources, watch modular videos and apply it the same evening.",
    duration: "Self-paced",
    level: "Entry level & quick start",
    intake: "Instant start on application",
    develop: [
      "No lectures, pure frameworks",
      "Resource toolkits & cheat sheets",
      "Active project template downloads",
      "Lifetime community upgrades",
    ],
    syllabus: [
      { label: "Module 1", title: "The Creative Ignition Blueprint" },
      { label: "Module 2", title: "The AI Co-pilot Framework" },
      { label: "Module 3", title: "Immediate Distribution Loop" },
    ],
    ctaLabel: "Unlock the instant vault",
  },
];

export function getDetailProgram(slug: string) {
  return DETAIL_PROGRAMS.find((p) => p.slug === slug);
}