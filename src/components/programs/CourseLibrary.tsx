"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Course, Track } from "@/data/program";
import { TrailerPlayer } from "./TrailerPlayer";

const TABS = ["All", "Trade", "Business", "Design"] as const;
type Tab = (typeof TABS)[number];
    
export function CourseLibrary({ courses }: { courses: Course[] }) {
  const [tab, setTab] = useState<Tab>("All");
  const visible = useMemo(
    () => (tab === "All" ? courses : courses.filter((c) => c.track === (tab as Track))),
    [courses, tab],
  );

  return (
    <div>
      <div role="tablist" aria-label="Filter courses by track" className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              tab === t ? "bg-brand-strong text-white" : "border border-line bg-white text-forest hover:border-brand"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((c) => (
            <motion.li
              key={c.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white hover:shadow-card"
            >
              <div className="p-4">
                <TrailerPlayer youtubeId={c.trailerYoutubeId} title={c.title} />
              </div>
              <div className="flex flex-1 flex-col gap-4 px-6 pb-7">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-yellow px-3 py-1 text-forest">{c.track}</span>
                  <span className="rounded-full bg-leaf-soft px-3 py-1 text-leaf-text">{c.ages}</span>
                </div>
                <h3 className="font-display text-xl font-bold leading-snug text-forest">{c.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{c.summary}</p>
                <div className="mt-auto">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-strong">Course outline</p>
                  <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                    {c.outcomes.map((o) => (
                      <li key={o} className="flex gap-2">
                        <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-leaf" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 && <p className="mt-10 text-center text-ink-muted">No courses in this track yet.</p>}
    </div>
  );
}