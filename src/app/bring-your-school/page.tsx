"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Mail, MessageCircle, Phone } from "lucide-react";
import { Marquee, Reveal } from "@/components/programs/Motion";

const OFFERS = [
  {
    title: "Trade Skills",
    tag: "Ages 9–15",
    body: "Hands-on practical training that gets students making and fixing real things.",
    tone: "bg-leaf-soft",
  },
  {
    title: "AI & Robotics Building",
    tag: "Ages 9–15",
    body: "Students build robots and bring in AI, learning by doing from the first class.",
    tone: "bg-yellow-soft",
  },
  {
    title: "Finance Class",
    tag: "Financial literacy",
    body: "An introduction to financial models: sales, forex, cryptocurrency and fintech.",
    tone: "bg-wash",
  },
];

const PARTNERS = [
  "Victory School International · 1,100+",
  "Floral College · 950+",
  "Kelsther International School · 900+",
  "Zenith International School · 850+",
  "EnnyDave College · 800+",
  "Isaac Newton School · 780+",
  "The Hill Private School · 720+",
  "Nature Trail School · 650+",
];

const ROLES = [
  "Principal / Head of School",
  "School Owner / Proprietor",
  "Vice Principal (Academics)",
  "Head of ICT / STEM Coordinator",
  "PTA / Board Representative",
];
const STATES = [
  "Lagos",
  "Ogun",
  "Oyo (Ibadan)",
  "Abuja (FCT)",
  "Rivers (Port Harcourt)",
  "Other States / Diaspora",
];
const PROGRAMS = [
  "Trade & Technical Skills",
  "Inter Junior & Senior Workshop",
  "Student Business School",
  "Game-Based Learning",
];
const COHORTS = ["50–100", "100–300", "300–600", "600+"];

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-forest placeholder:text-ink-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";
const label = "mb-1.5 block text-sm font-semibold text-forest";

export default function ForSchoolsPage() {
  return (
    <main className="bg-white text-forest">
      {/* Hero */}
      <section className="relative overflow-hidden bg-night px-6 pb-24 pt-32 text-on-dark md:px-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand/30 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow"
          >
            For schools
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[1.05] md:text-7xl"
          >
            Bring the School Wall down for your students.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 max-w-2xl text-lg text-on-dark-muted"
          >
            Our partnership adds accredited masterclasses in trade skills, AI literacy,
            creative storytelling, leadership and simulations to your school&apos;s curriculum.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#enrol"
              className="inline-flex items-center gap-2 rounded-full bg-brand-strong px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-hover"
            >
              Enrol your School Now <ArrowRight size={18} />
            </a>
            <a
              href="https://wa.me/2349016498377"
              className="inline-flex items-center gap-2 rounded-full border border-on-dark/30 px-7 py-3.5 font-semibold text-on-dark transition hover:bg-on-dark/10"
            >
              <MessageCircle size={18} /> Book a call
            </a>
          </motion.div>
        </div>
      </section>

      {/* Partner strip */}
      <section className="border-b border-line py-6">
        <Marquee items={PARTNERS} duration={40} className="text-sm font-semibold text-ink-soft" />
      </section>

      {/* Offers */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:px-12">
        <Reveal>
          <h2 className="font-display text-4xl font-bold md:text-5xl">What your students get</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {OFFERS.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.1}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className={`h-full rounded-3xl p-8 shadow-card ${o.tone}`}
              >
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-leaf-text">
                  {o.tag}
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold">{o.title}</h3>
                <p className="mt-3 text-ink-soft">{o.body}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Form */}
      <section id="enrol" className="bg-mist px-6 py-24 md:px-12">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <h2 className="font-display text-4xl font-bold md:text-5xl">Enrol your school</h2>
            <p className="mt-4 text-ink-soft">
              Tell us about your school and we will send the programme outline and set up a
              meeting with our liaison desk.
            </p>
            <ul className="mt-8 space-y-4 text-ink-soft">
              <li className="flex gap-3"><Phone size={20} className="text-leaf-text" /> WhatsApp +234 901 649 8377</li>
              <li className="flex gap-3"><Mail size={20} className="text-leaf-text" /> beyondtheschoolwallng@gmail.com</li>
              <li className="text-sm text-ink-muted">Liaison desk: Mon–Fri, 8:00 AM–6:00 PM WAT</li>
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <SchoolForm />
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-24 md:px-12">
        <Reveal className="mx-auto max-w-6xl rounded-[2rem] bg-forest p-10 text-center text-on-dark md:p-16">
          <h2 className="font-display text-4xl font-bold md:text-5xl">Not sure yet? Talk to us first.</h2>
          <p className="mx-auto mt-4 max-w-xl text-on-dark-muted">
            Book a short strategy call and we will suggest the right mix of programmes for your students.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#enrol" className="rounded-full bg-yellow px-7 py-3.5 font-semibold text-forest transition hover:-translate-y-0.5">
              Enrol your School Now
            </a>
            <Link href="/programs" className="rounded-full border border-on-dark/30 px-7 py-3.5 font-semibold text-on-dark transition hover:bg-on-dark/10">
              See our programs
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

function SchoolForm() {
  const [programs, setPrograms] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  const toggle = (p: string) =>
    setPrograms((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]));

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    // TODO: send { ...data, programs } to your endpoint, CRM or Google Sheet.
    void data;
    setSent(true);
  }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl bg-leaf-soft p-10 text-center"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-leaf text-white">
          <Check size={28} />
        </span>
        <h3 className="mt-6 font-display text-2xl font-bold">Thank you. We have your school.</h3>
        <p className="mt-2 text-ink-soft">Our liaison desk will contact you shortly.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-3xl bg-white p-8 shadow-card md:p-10">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className={label} htmlFor="school">School or institution name *</label>
          <input id="school" name="school" required className={field} />
        </div>
        <div>
          <label className={label} htmlFor="contact">Contact person name *</label>
          <input id="contact" name="contact" required className={field} />
        </div>
        <div>
          <label className={label} htmlFor="role">Designation / role *</label>
          <select id="role" name="role" required defaultValue="" className={field}>
            <option value="" disabled>Select a role</option>
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="email">Official email *</label>
          <input id="email" name="email" type="email" required className={field} />
        </div>
        <div>
          <label className={label} htmlFor="phone">Phone / WhatsApp *</label>
          <input id="phone" name="phone" type="tel" required className={field} />
        </div>
        <div>
          <label className={label} htmlFor="state">State / location *</label>
          <select id="state" name="state" required defaultValue="" className={field}>
            <option value="" disabled>Select a state</option>
            {STATES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="address">Physical school address</label>
          <input id="address" name="address" className={field} />
        </div>
      </div>

      <fieldset>
        <legend className={label}>Programmes of interest</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {PROGRAMS.map((p) => {
            const on = programs.includes(p);
            return (
              <button
                type="button"
                key={p}
                onClick={() => toggle(p)}
                aria-pressed={on}
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-left text-sm transition ${
                  on ? "border-leaf bg-leaf-soft text-leaf-text" : "border-line hover:border-brand"
                }`}
              >
                <span className={`flex h-5 w-5 items-center justify-center rounded-md border ${on ? "border-leaf bg-leaf text-white" : "border-line"}`}>
                  {on && <Check size={14} />}
                </span>
                {p}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className={label}>Target cohort size</legend>
        <div className="flex flex-wrap gap-2">
          {COHORTS.map((c, i) => (
            <label key={c} className="cursor-pointer">
              <input type="radio" name="cohort" value={c} defaultChecked={i === 1} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm transition peer-checked:border-brand peer-checked:bg-wash peer-checked:font-semibold">
                {c}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={label} htmlFor="notes">Special requirements or questions</label>
        <textarea id="notes" name="notes" rows={4} className={field} />
      </div>

      <p className="text-xs text-ink-muted">
        By submitting, you agree to receive programme outlines and meeting links from BTSW.
      </p>

      <button
        type="submit"
        className="w-full rounded-full bg-brand-strong px-6 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-hover"
      >
        Register Your School Now
      </button>
    </form>
  );
}