"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const BULLETS = [
  "Core Stoic character development",
  "Software design",
  "Real campus revenue streams",
];

export default function LoginPage() {
  const [busy, setBusy] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    // TODO: call your auth endpoint, then redirect to the student portal.
  }

  return (
    <main className="grid min-h-screen bg-white text-forest lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-night p-12 text-on-dark lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-brand/25 blur-3xl" />
        <Link href="/" className="relative font-display text-lg font-bold">BTSW.</Link>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <h1 className="font-display text-6xl font-bold leading-[1.05]">Raise your execution bar.</h1>
          <p className="mt-6 max-w-md text-on-dark-muted">
            Our curriculum focuses on core Stoic character development, software design, and actual campus revenue streams.
          </p>
          <ul className="mt-10 space-y-3">
            {BULLETS.map((b, i) => (
              <motion.li
                key={b}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <span className="h-2 w-2 rounded-full bg-yellow" />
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
            <h2 className="font-display text-4xl font-bold">Welcome back</h2>
            <p className="mt-2 text-ink-soft">
              Enter your credentials below to access your courses and AI Playground tasks.
            </p>
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" required className="w-full rounded-xl border border-line px-4 py-3 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30" />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-semibold">Password</label>
              <Link href="/forgot-password" className="text-sm font-semibold text-leaf-text hover:underline">Forgot?</Link>
            </div>
            <input id="password" name="password" type="password" autoComplete="current-password" required className="w-full rounded-xl border border-line px-4 py-3 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30" />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand-strong px-6 py-4 font-semibold text-white transition hover:bg-brand-hover disabled:opacity-60"
          >
            {busy ? "Verifying…" : "Verify credentials & Log In"}
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </button>

          <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-ink-muted">
            <span className="h-px flex-1 bg-line" /> Or secure log in <span className="h-px flex-1 bg-line" />
          </div>

          <button type="button" className="w-full rounded-full border border-line px-6 py-4 font-semibold transition hover:border-brand hover:bg-wash">
            Connect Google Account
          </button>

          <p className="text-center text-sm text-ink-soft">
            Don&apos;t have a secure workspace?{" "}
            <Link href="/register" className="font-semibold text-brand-strong hover:underline">Create an account</Link>
          </p>
        </motion.form>
      </section>
    </main>
  );
}