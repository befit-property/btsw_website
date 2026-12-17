"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Package, ShieldCheck, Receipt, ShoppingCart, Star } from "lucide-react";
import { Marquee, Reveal } from "@/components/programs/Motion";

type Cat =
  | "Tournament Chess"
  | "Business & Real Estate"
  | "4X Strategy"
  | "STEM & Chemistry"
  | "Financial Literacy";

type Product = {
  name: string;
  cat: Cat;
  rating: number;
  price: number | null; // null = not listed on the live page
  slug: string;
};

const CATS: Cat[] = ["Tournament Chess", "Business & Real Estate", "4X Strategy", "STEM & Chemistry", "Financial Literacy"];

const PRODUCTS: Product[] = [
  { name: 'Juegoal 20" Portable Chess & Checkers Set (2-in-1 Travel Set)', cat: "Tournament Chess", rating: 4.9, price: 42000, slug: "juegoal-chess-checkers" },
  { name: "Monopoly: Classic Family Board Game (Token Vote Edition)", cat: "Business & Real Estate", rating: 4.8, price: 38500, slug: "monopoly-token-vote" },
  { name: "Ice Cream Empire Board Game", cat: "Business & Real Estate", rating: 4.9, price: 45000, slug: "ice-cream-empire" },
  { name: "Genius Games Ion: A Compound Building Game (2nd Edition)", cat: "STEM & Chemistry", rating: 4.8, price: null, slug: "genius-games-ion" },
  { name: "CATAN Board Game (6th Edition)", cat: "4X Strategy", rating: 4.9, price: 58000, slug: "catan-6th-edition" },
  { name: "SimplyFun BankIt! Money Management Board Game", cat: "Financial Literacy", rating: 4.8, price: null, slug: "simplyfun-bankit" },
];

const TRUST = [
  { icon: Package, title: "2–3 Weeks Delivery", body: "Nationwide dispatch." },
  { icon: ShieldCheck, title: "100% Genuine", body: "Factory-sealed boxed sets." },
  { icon: Receipt, title: "Direct Checkout", body: "Instant receipts and invoices." },
];

const SCHOOLS = [
  "Floral College", "EnnyDave College", "Victory School International", "Zenith International School",
  "The Hill Private School", "Nature Trail School", "Isaac Newton School", "Kelsther International School",
];

const formatPrice = (p: number | null) => (p === null ? "Price not listed" : `₦${p.toLocaleString("en-NG")}`);

export default function TabletopGamesPage() {
  const [cat, setCat] = useState<"All" | Cat>("All");
  const [cart, setCart] = useState<string[]>([]);

  const toggleCart = (slug: string) =>
    setCart((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));

  const visible = PRODUCTS.filter((p) => cat === "All" || p.cat === cat);

  return (
    <main className="bg-white text-forest">
      {/* Hero */}
      <section className="relative overflow-hidden bg-night px-6 pb-24 pt-20 text-on-dark md:px-12">
        <div className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-yellow/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow">
              Official tabletop store
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-5xl font-bold leading-[1.05] md:text-6xl"
            >
              Official tabletop &amp; board game store.
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-6 max-w-xl text-lg text-on-dark-muted">
              Order tournament chess sets, Monopoly, strategy games, STEM chemistry sets and financial-literacy games directly.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mt-10">
              <a href="#shop" className="rounded-full bg-brand-strong px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-hover">
                Start Shopping
              </a>
            </motion.div>
          </div>

          <div className="grid gap-4">
            {TRUST.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-5 rounded-2xl border border-on-dark/15 bg-on-dark/5 p-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow text-forest">
                  <t.icon size={22} />
                </span>
                <div>
                  <p className="font-display text-lg font-bold">{t.title}</p>
                  <p className="text-sm text-on-dark-muted">{t.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner strip */}
      <section className="border-b border-line py-6">
        <Marquee items={SCHOOLS} duration={40} className="text-sm font-semibold text-ink-soft" />
      </section>

      {/* Shop */}
      <section id="shop" className="mx-auto max-w-6xl px-6 py-24 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="font-display text-4xl font-bold md:text-5xl">Shop the collection</h2>
            <p className="mt-3 text-ink-soft">Cart: {cart.length} item{cart.length === 1 ? "" : "s"}</p>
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
                {c === "All" ? "All Games" : c}
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => {
              const added = cart.includes(p.slug);
              return (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ y: -6 }}
                  className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card"
                >
                  <div className="flex h-44 items-center justify-center bg-wash">
                    <span className="font-display text-5xl font-bold text-brand-strong/30">{p.name.charAt(0)}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-brand-strong">{p.cat}</span>
                      <span className="flex items-center gap-1 text-leaf-text">
                        <Star size={13} className="fill-leaf-text" /> {p.rating.toFixed(1)}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug">{p.name}</h3>
                    <p className="mt-2 text-sm text-leaf-text">2–3 Weeks · In Stock</p>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                      <span className="font-display text-lg font-bold">{formatPrice(p.price)}</span>
                      <button
                        type="button"
                        onClick={() => toggleCart(p.slug)}
                        aria-pressed={added}
                        className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                          added ? "bg-leaf-soft text-leaf-text" : "bg-brand-strong text-white hover:bg-brand-hover"
                        }`}
                      >
                        {added ? <Check size={15} /> : <ShoppingCart size={15} />}
                        {added ? "Added" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </section>
    </main>
  );
}