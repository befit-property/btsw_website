"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Star } from "lucide-react";
import { Marquee, Reveal } from "@/components/programs/Motion";

type Cat =
  | "Business & Tycoon"
  | "Logistics & Transit"
  | "Governance & Diplomacy"
  | "Engineering & STEM"
  | "4X & Tactics";

type App = {
  title: string;
  dev: string;
  cat: Cat;
  rating: number;
  price: string;
  tags: string[];
  note: string;
};

const CATS: Cat[] = [
  "Business & Tycoon",
  "Logistics & Transit",
  "Governance & Diplomacy",
  "Engineering & STEM",
  "4X & Tactics",
];

const APPS: App[] = [
  { title: "Game Dev Tycoon", dev: "Greenheart Games", cat: "Business & Tycoon", rating: 4.8, price: "$4.99", tags: ["startup", "product", "cashflow", "business"], note: "Trains product-market fit and cashflow runway management." },
  { title: "Mini Motorways", dev: "Dinosaur Polo Club", cat: "Logistics & Transit", rating: 4.9, price: "Apple Arcade / premium", tags: ["logistics", "traffic", "bottleneck", "queue", "transit"], note: "Trains bottleneck elimination and dynamic queuing." },
  { title: "Rebel Inc.", dev: "Ndemic Creations", cat: "Governance & Diplomacy", rating: 4.7, price: "Free", tags: ["negotiation", "governance", "inflation", "stakeholders", "diplomacy"], note: "Trains multi-stakeholder negotiation and inflation control." },
  { title: "Pocket City 2", dev: "Codebrew Games", cat: "Business & Tycoon", rating: 4.8, price: "$4.99", tags: ["city", "tax", "policy", "zoning", "economics"], note: "Trains municipal tax policy and zoning." },
  { title: "Poly Bridge 2", dev: "Dry Cactus", cat: "Engineering & STEM", rating: 4.8, price: "$1.99", tags: ["engineering", "stress", "materials", "cost", "physics"], note: "Trains tensile stress calculation and material cost optimisation." },
  { title: "The Battle of Polytopia", dev: "Midjiwan AB", cat: "4X & Tactics", rating: 4.7, price: "Free", tags: ["strategy", "tech", "empire", "compounding", "4x"], note: "Trains tech prioritisation and capital compounding." },
  { title: "Mindustry", dev: "Anuke", cat: "Logistics & Transit", rating: 4.8, price: "Free on Android", tags: ["automation", "supply", "factory", "industry", "logistics"], note: "Trains automated supply chain architecture." },
  { title: "Motorsport Manager Mobile 3", dev: "Playsport Games", cat: "Business & Tycoon", rating: 4.8, price: "$3.99", tags: ["data", "analytics", "sponsor", "negotiation", "telemetry"], note: "Trains telemetry analytics and sponsor negotiation." },
  { title: "Plague Inc.", dev: "Ndemic Creations", cat: "Governance & Diplomacy", rating: 4.7, price: "Free on Android", tags: ["systems", "public", "health", "global", "crisis"], note: "Trains complex systems thinking and public health dynamics." },
  { title: "Human Resource Machine", dev: "Tomorrow Corporation", cat: "Engineering & STEM", rating: 4.8, price: "$4.99", tags: ["logic", "code", "computational", "thinking", "programming"], note: "Trains computational thinking." },
  { title: "Terra Nil", dev: "Free Lives / Devolver Digital", cat: "Governance & Diplomacy", rating: 4.7, price: "Included with Netflix", tags: ["ecology", "circular", "climate", "restoration", "sustainability"], note: "Trains circular economy and climate thermodynamics." },
  { title: "Chess.com: Play & Learn", dev: "Chess.com", cat: "4X & Tactics", rating: 4.8, price: "Free", tags: ["chess", "strategy", "spatial", "tactics", "centre"], note: "Trains spatial calculation and centre control." },
];

const PROMPTS = ["startup cashflow", "supply chain gridlock", "crisis diplomacy", "structural stress tests", "factory automation"];

export default function GameRecommendationsPage() {
  const [cat, setCat] = useState<"All" | Cat>("All");
  const [query, setQuery] = useState("");

  const ranked = useMemo(() => {
    const words = query.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 2);
    const base = APPS.filter((a) => cat === "All" || a.cat === cat);
    if (words.length === 0) return base.map((a) => ({ a, score: 0 }));
    return base
      .map((a) => ({
        a,
        score: a.tags.filter((t) => words.some((w) => t.includes(w) || w.includes(t))).length,
      }))
      .filter((x) => x.score > 0)
      .sort((x, y) => y.score - x.score);
  }, [cat, query]);

  return (
    <main className="bg-white text-forest">
      {/* Hero */}
      <section className="relative overflow-hidden bg-night px-6 pb-24 pt-20 text-on-dark md:px-12">
        <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-brand/25 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow">
            App Store &amp; Google Play
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[1.05] md:text-7xl"
          >
            Top mobile simulation games for real skills.
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-10 flex flex-wrap gap-4">
            <a href="#catalog" className="rounded-full bg-brand-strong px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-hover">
              Browse App Catalog ({APPS.length})
            </a>
            <a href="#matcher" className="rounded-full border border-on-dark/30 px-7 py-3.5 font-semibold text-on-dark transition hover:bg-on-dark/10">
              AI Game Matcher
            </a>
          </motion.div>
        </div>
      </section>

      {/* Matcher */}
      <section id="matcher" className="bg-mist px-6 py-20 md:px-12">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <h2 className="font-display text-4xl font-bold">Tell us the skill you want to practise.</h2>
            <p className="mt-3 text-ink-soft">We will suggest the games that train it best.</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <label className="flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-4 shadow-card focus-within:border-brand">
              <Search size={20} className="text-ink-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. I want to understand cashflow"
                aria-label="Describe the skill you want to practise"
                className="w-full bg-transparent text-forest placeholder:text-ink-muted focus:outline-none"
              />
            </label>
            <div className="mt-4 flex flex-wrap gap-2">
              {PROMPTS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setQuery(p)}
                  className="rounded-full border border-line bg-white px-4 py-2 text-sm transition hover:border-brand hover:bg-wash"
                >
                  {p}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Catalog */}
      <section id="catalog" className="mx-auto max-w-6xl px-6 py-24 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="font-display text-4xl font-bold md:text-5xl">The app catalog</h2>
            <p className="mt-3 text-ink-soft">
              {query ? `${ranked.length} match${ranked.length === 1 ? "" : "es"} for “${query}”` : `${ranked.length} games`}
            </p>
          </Reveal>
          <div role="tablist" className="flex flex-wrap gap-2">
            {(["All", ...CATS] as const).map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  cat === c ? "border-brand-strong bg-brand-strong text-white" : "border-line text-ink-soft hover:border-brand"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {ranked.map(({ a }) => (
              <motion.li
                key={a.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col rounded-3xl border border-line bg-white p-7 shadow-card"
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="rounded-full bg-wash px-3 py-1 text-brand-strong">{a.cat}</span>
                  <span className="flex items-center gap-1 text-leaf-text">
                    <Star size={14} className="fill-leaf-text" /> {a.rating.toFixed(1)}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{a.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{a.dev}</p>
                <p className="mt-4 text-sm text-ink-soft">{a.note}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-7">
                  <span className="text-sm font-semibold">{a.price}</span>
                  <div className="flex gap-2">
                    {/* TODO: replace with the real store links for each app */}
                    <button type="button" className="rounded-full border border-line px-4 py-2 text-xs font-semibold transition hover:border-brand">
                      App Store
                    </button>
                    <button type="button" className="rounded-full border border-line px-4 py-2 text-xs font-semibold transition hover:border-brand">
                      Google Play
                    </button>
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </section>

      {/* Educators */}
      <section className="px-6 pb-24 md:px-12">
        <Reveal className="mx-auto max-w-6xl rounded-[2rem] bg-forest p-10 text-on-dark md:p-16">
          <h2 className="font-display text-4xl font-bold md:text-5xl">For educators</h2>
          <p className="mt-4 max-w-2xl text-on-dark-muted">
            Bring classroom tournament boards and negotiation events to your school.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/bring-your-school" className="rounded-full bg-yellow px-7 py-3.5 font-semibold text-forest transition hover:-translate-y-0.5">
              Partner with BTSW
            </a>
            <a href="/simulations/tabletop-games" className="rounded-full border border-on-dark/30 px-7 py-3.5 font-semibold text-on-dark transition hover:bg-on-dark/10">
              Get Physical Board Sets
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}