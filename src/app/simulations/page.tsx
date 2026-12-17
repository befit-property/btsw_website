"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Users, Star, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/programs/Motion";

type Game = {
  title: string;
  format: "Virtual Labs" | "Tabletop Boards" | "Hybrid Council";
  free: boolean;
  price: string;
  rating: number;
  duration: string;
  squad: string;
  focus: string;
};

const GAMES: Game[] = [
  { title: "Lagos Hustle Arena: Commercial Negotiation", format: "Virtual Labs", free: true, price: "Free", rating: 4.9, duration: "45 min", squad: "Solo", focus: "Negotiation" },
  { title: "Strategic Tabletop Chess & Spatial Defense", format: "Tabletop Boards", free: false, price: "₦5,000", rating: 5.0, duration: "60 min", squad: "2 players", focus: "Chess / Spatial" },
  { title: "Cold-Chain AgroTech Logistics Board", format: "Tabletop Boards", free: false, price: "₦12,500 / team set", rating: 4.8, duration: "75 min", squad: "3–5 players", focus: "Logistics" },
  { title: "Diplomatic Coalition & Treaty Table", format: "Hybrid Council", free: true, price: "Free", rating: 4.8, duration: "90 min", squad: "6–12 players", focus: "Negotiation" },
  { title: "Lagos Supply Chain & Crisis Command", format: "Virtual Labs", free: false, price: "₦7,500 / syndicate", rating: 4.9, duration: "2 hrs", squad: "4–6 players", focus: "Crisis" },
  { title: "The Skeptical Director Board Pitch", format: "Virtual Labs", free: true, price: "Free", rating: 5.0, duration: "40 min", squad: "Solo", focus: "Negotiation" },
  { title: "Neuro-Cognitive Velocity Sprint", format: "Virtual Labs", free: true, price: "Free", rating: 4.9, duration: "30 min", squad: "Solo · live 24/7", focus: "Speed" },
  { title: "Grandmaster Rapid Blitz", format: "Tabletop Boards", free: false, price: "₦3,500 / contender", rating: 4.9, duration: "45 min", squad: "2 players", focus: "Logic" },
];

const EVENTS = [
  { date: "14 May 2026", title: "Recorded replay: alumni director negotiation simulation", note: "Open access" },
  { date: "28 June 2026", title: "Virtual Lagos supply chain crisis simulation", note: "12 slots left" },
  { date: "5 July 2026", title: "Physical tabletop and chess sprint", note: "8 slots left" },
];

const STEPS = ["Choose a game", "Register", "Play & debrief"];
const FILTERS = ["All", "Free", "Paid"] as const;

export default function SimulationsPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const visible = useMemo(
    () =>
      GAMES.filter((g) =>
        filter === "All" ? true : filter === "Free" ? g.free : !g.free
      ),
    [filter]
  );

  return (
    <main className="bg-white text-forest">
      {/* Hero */}
      <section className="relative overflow-hidden bg-night px-6 pb-24 pt-32 text-on-dark md:px-12">
        <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-leaf/25 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow"
          >
            Simulation Games for Students
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-5xl font-bold leading-[1.05] md:text-7xl"
          >
            Real decisions. Zero theory.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 max-w-2xl text-lg text-on-dark-muted"
          >
            Crisis simulations, negotiation labs and physical tabletop games. Pick a game, play it, then
            get a debrief from a mentor.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a href="#games" className="rounded-full bg-brand-strong px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-hover">
              Enter Virtual Simulation
            </a>
            <Link href="/bring-your-school" className="rounded-full border border-on-dark/30 px-7 py-3.5 font-semibold text-on-dark transition hover:bg-on-dark/10">
              Bring this to your school
            </Link>
          </motion.div>

          {/* Steps */}
          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.1 }}
                className="rounded-2xl border border-on-dark/15 bg-on-dark/5 p-6"
              >
                <span className="font-display text-3xl font-bold text-yellow">0{i + 1}</span>
                <p className="mt-2 font-semibold">{s}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Games */}
      <section id="games" className="mx-auto max-w-6xl px-6 py-24 md:px-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-4xl font-bold md:text-5xl">The game directory</h2>
            <p className="mt-3 text-ink-soft">{visible.length} games. Filter by price.</p>
          </div>
          <div role="tablist" className="flex gap-2 rounded-full bg-wash p-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className="relative rounded-full px-5 py-2 text-sm font-semibold"
              >
                {filter === f && (
                  <motion.span
                    layoutId="sim-filter"
                    className="absolute inset-0 rounded-full bg-brand-strong"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={`relative ${filter === f ? "text-white" : "text-ink-soft"}`}>{f}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.ul layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((g) => (
              <motion.li
                key={g.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col rounded-3xl border border-line bg-white p-7 shadow-card"
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="rounded-full bg-wash px-3 py-1 text-brand-strong">{g.format}</span>
                  <span className="flex items-center gap-1 text-leaf-text"><Star size={14} className="fill-leaf-text" /> {g.rating.toFixed(1)}</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold leading-snug">{g.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">Focus: {g.focus}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm text-ink-soft">
                  <span className="flex items-center gap-1.5"><Clock size={15} /> {g.duration}</span>
                  <span className="flex items-center gap-1.5"><Users size={15} /> {g.squad}</span>
                </div>
                <div className="mt-auto flex items-center justify-between pt-7">
                  <span className="font-display text-lg font-bold">{g.price}</span>
                  <button className="rounded-full bg-brand-strong px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover">
                    Register
                  </button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </section>

      {/* Events */}
      <section className="bg-mist px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="font-display text-4xl font-bold md:text-5xl">Upcoming simulation events</h2>
          </Reveal>
          <ul className="mt-12 divide-y divide-line">
            {EVENTS.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.08}>
                <li className="group flex flex-col gap-2 py-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-leaf-text">{e.date}</p>
                    <p className="mt-1 font-display text-xl font-bold">{e.title}</p>
                  </div>
                  <span className="flex items-center gap-2 text-sm text-ink-muted">
                    {e.note}
                    <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      {/* Sub pages */}
<section className="mx-auto max-w-6xl px-6 pb-24 md:px-12">
  <div className="grid gap-6 md:grid-cols-2">
    {[
      {
        href: "/simulations/game-recommendations",
        title: "Mobile simulation games",
        body: "Twelve top-rated mobile games for business, logistics, governance and engineering skills.",
        tone: "bg-leaf-soft",
      },
      {
        href: "/simulations/tabletop-games",
        title: "Tabletop store",
        body: "Official tournament chess, CATAN, Monopoly and financial-literacy board games, delivered in 2–3 weeks.",
        tone: "bg-yellow-soft",
      },
    ].map((c) => (
      <Link
        key={c.href}
        href={c.href}
        className={`group rounded-3xl p-8 shadow-card transition hover:-translate-y-1 ${c.tone}`}
      >
        <h3 className="font-display text-2xl font-bold">{c.title}</h3>
        <p className="mt-3 text-ink-soft">{c.body}</p>
        <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-strong">
          Explore <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </span>
      </Link>
    ))}
  </div>
</section>

      {/* Custom */}
      <section className="px-6 py-24 md:px-12">
        <Reveal className="mx-auto max-w-6xl rounded-[2rem] bg-forest p-10 text-on-dark md:p-16">
          <h2 className="font-display text-4xl font-bold md:text-5xl">Need a game built for your school or company?</h2>
          <p className="mt-4 max-w-2xl text-on-dark-muted">
            We build bespoke simulation games for companies, schools and events.
          </p>
          <a href="https://wa.me/2349016498377" className="mt-8 inline-block rounded-full bg-yellow px-7 py-3.5 font-semibold text-forest transition hover:-translate-y-0.5">
            Chat with an agent
          </a>
        </Reveal>
      </section>
    </main>
  );
}