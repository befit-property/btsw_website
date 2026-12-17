"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const BULLETS = [
  "Direct cohort matching algorithms",
  "Unlock 5 major on-chain schools",
  "AI simulation playgrounds loaded with real objections",
];

export default function RegisterPage() {
  const [busy, setBusy] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    // TODO: create the account through your auth provider, then redirect to the portal.
  }

  return (
    <main className="grid min-h-screen bg-white text-forest lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-night p-12 text-on-dark lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -left-32 bottom-10 h-96 w-96 rounded-full bg-leaf/25 blur-3xl" />
        <nav className="relative flex items-center gap-2 text-sm text-on-dark-muted">
          <Link href="/" className="hover:text-on-dark">Home</Link> / <span className="text-on-dark">Enrollment &amp; Register</span>
        </nav>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <h1 className="font-display text-6xl font-bold leading-[1.05]">Join thousands of student innovators.</h1>
          <p className="mt-6 max-w-md text-on-dark-muted">
            Start building concrete portfolios, master stoicism under crisis, and negotiate bulk supplies like an executive.
          </p>
          <ul className="mt-10 space-y-4">
            {BULLETS.map((b, i) => (
              <motion.li
                key={b}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-3"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                  <Check size={14} />
                </span>
                {b}
              </motion.li>
            ))}
          </ul>
        </motion.div>
        <p className="relative text-sm text-on-dark-muted">© 2026 BTSW Nigeria • Educational Innovation Unit</p>
      </section>

      <section className="flex items-center justify-center px-6 py-16">
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md space-y-5"
        >
          <div>
            <h2 className="font-display text-4xl font-bold">Get Started</h2>
            <p className="mt-2 text-ink-soft">
              Create a free educational account below to match your first active week structure.
            </p>
          </div>

          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">Full name</label>
            <input id="name" name="name" autoComplete="name" required className="w-full rounded-xl border border-line px-4 py-3 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30" />
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Active email</label>
            <input id="email" name="email" type="email" autoComplete="email" required className="w-full rounded-xl border border-line px-4 py-3 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30" />
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-semibold">Password</label>
            <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required className="w-full rounded-xl border border-line px-4 py-3 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30" />
            <p className="mt-1.5 text-xs text-ink-muted">At least 8 characters.</p>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand-strong px-6 py-4 font-semibold text-white transition hover:bg-brand-hover disabled:opacity-60"
          >
            {busy ? "Creating…" : "Register Profile & Enter Portal"}
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </button>

          <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-ink-muted">
            <span className="h-px flex-1 bg-line" /> Or registration options <span className="h-px flex-1 bg-line" />
          </div>

          <button type="button" className="w-full rounded-full border border-line px-6 py-4 font-semibold transition hover:border-brand hover:bg-wash">
            Connect with Google Account
          </button>

          <p className="text-center text-sm text-ink-soft">
            Have a secure workspace?{" "}
            <Link href="/login" className="font-semibold text-brand-strong hover:underline">Log in instead</Link>
          </p>
        </motion.form>
      </section>
    </main>
  );
}