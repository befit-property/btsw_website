import type { Metadata } from "next";
import Link from "next/link";
import { DETAIL_PROGRAMS, JUNIOR } from "@/data/program";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "Programs | Beyond The School Wall" };

const cards = [
  {
    href: `/programs/${JUNIOR.slug}`,
    eyebrow: JUNIOR.eyebrow,
    title: JUNIOR.title,
    summary: JUNIOR.intro,
    tone: "bg-yellow",
  },
  ...DETAIL_PROGRAMS.map((p, i) => ({
    href: `/programs/${p.slug}`,
    eyebrow: p.eyebrow,
    title: p.title,
    summary: p.summary,
    tone: ["bg-leaf-soft", "bg-brand", "bg-yellow-soft", "bg-wash"][i] ?? "bg-wash",
  })),
];

export default function ProgramsPage() {
  return (
    <main>
      <section className="bg-forest text-on-dark">
        <div className="mx-auto max-w-[1240px] px-6 pb-20 pt-24">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-yellow">Our programs</p>
            <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold leading-[1.05] text-white md:text-7xl">
              Master the art of resourcefulness.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-on-dark-muted">
              Digital ecosystems, masterclasses and micro-degrees that bridge the gap between school and the real world.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <ul className="mx-auto grid max-w-[1240px] gap-8 px-6 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((c, i) => (
            <li key={c.href}>
              <Reveal delay={(i % 3) * 0.1}>
                <Link
                  href={c.href}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition duration-500 hover:-translate-y-1 hover:shadow-card"
                >
                  <div className={`${c.tone} flex h-44 items-end p-6`}>
                    <span className="font-display text-6xl font-bold text-forest/25 transition group-hover:text-forest/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-8">
                    <p className="text-xs font-semibold uppercase tracking-widest text-leaf-text">{c.eyebrow}</p>
                    <h2 className="mt-3 font-display text-2xl font-bold text-forest">{c.title}</h2>
                    <p className="mt-3 flex-1 text-ink-muted">{c.summary}</p>
                    <span className="mt-6 font-semibold text-brand-strong transition group-hover:translate-x-1">
                      Explore →
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}