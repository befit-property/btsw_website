"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const TABS = [
  { href: "/simulations", label: "Simulation games" },
  { href: "/simulations/game-recommendations", label: "Mobile games" },
  { href: "/simulations/tabletop-games", label: "Tabletop store" },
];

export default function SimTabs() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Simulation sections"
      className="sticky top-16 z-30 border-b border-line bg-white/90 backdrop-blur"
    >
      <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-6 py-3 md:px-12">
        {TABS.map((t) => {
          const active = pathname === t.href;
          return (
            <li key={t.href}>
              <Link
                href={t.href}
                aria-current={active ? "page" : undefined}
                className="relative block whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold"
              >
                {active && (
                  <motion.span
                    layoutId="sim-tab"
                    className="absolute inset-0 rounded-full bg-brand-strong"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={`relative ${active ? "text-white" : "text-ink-soft hover:text-forest"}`}>
                  {t.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}