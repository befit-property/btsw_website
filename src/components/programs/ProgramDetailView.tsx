import { WHATSAPP_URL, type DetailProgram } from "@/data/program";
import { ImageTile } from "./Media";
import { ProgramHero } from "./ProgramHero";
import { Marquee, Reveal } from "./Motion";
// import Mar
import { SchoolBanner } from "./SchoolBanner";

const HERO_TONES = ["bg-leaf", "bg-brand", "bg-yellow"];
const NUM_TONES = ["bg-brand", "bg-yellow", "bg-leaf", "bg-wash"];

export function ProgramDetailView({ program: p }: { program: DetailProgram }) {
  const facts = [
    { k: "Duration", v: p.duration },
    { k: "Level", v: p.level },
    { k: "Intake", v: p.intake },
  ];

  return (
    <main>
      <ProgramHero
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.summary}
        primary={{ label: p.ctaLabel, href: "/register" }}
        secondary={{ label: "Ask us on WhatsApp", href: WHATSAPP_URL }}
        images={HERO_TONES.map((tone, i) => ({ tone, src: p.images?.[i] }))}
      />

      <section className="border-y border-line bg-yellow-soft py-6">
        <Marquee
          duration={36}
          items={facts.map((f) => (
            <span key={f.k} className="flex items-center gap-4 font-display text-lg font-semibold text-forest">
              <span className="text-xs font-semibold uppercase tracking-widest text-ink-muted">{f.k}</span>
              {f.v}
              <span aria-hidden="true" className="text-brand-strong">✦</span>
            </span>
          ))}
        />
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-[1240px] gap-16 px-6 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <Reveal className="lg:sticky lg:top-28">
            <ImageTile src={p.images?.[3]} tone="bg-leaf-soft" className="aspect-[4/5] rounded-[2.5rem]" />
          </Reveal>
          <div>
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-widest text-leaf-text">What you will develop</p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-forest">Skills, built week by week.</h2>
            </Reveal>
            <ul className="mt-10 space-y-4">
              {p.develop.map((item, i) => (
                <li key={item}>
                  <Reveal delay={i * 0.08}>
                    <div className="flex items-center gap-5 rounded-2xl border border-line p-5 transition hover:border-brand hover:shadow-card">
                      <span
                        className={`grid size-11 shrink-0 place-items-center rounded-full font-display font-bold text-forest ${NUM_TONES[i % NUM_TONES.length]}`}
                      >
                        {i + 1}
                      </span>
                      <span className="font-medium text-forest">{item}</span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {p.highlights && (
        <section className="bg-mist py-24">
          <div className="mx-auto max-w-[1240px] px-6">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-widest text-leaf-text">Highlights</p>
              {p.highlightsTitle && (
                <h2 className="mt-3 font-display text-4xl font-bold text-forest">{p.highlightsTitle}</h2>
              )}
            </Reveal>
            <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {p.highlights.map((h, i) => (
                <li key={h.title}>
                  <Reveal delay={i * 0.1}>
                    <article className="h-full rounded-3xl bg-white p-7 transition hover:-translate-y-1 hover:shadow-card">
                      <span aria-hidden="true" className="mb-6 block size-12 rounded-full bg-yellow" />
                      <h3 className="font-display text-xl font-bold text-forest">{h.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">{h.body}</p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {p.grants && (
        <section className="bg-forest py-24 text-on-dark">
          <div className="mx-auto max-w-[1240px] px-6">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-widest text-yellow">Grants</p>
              <h2 className="mt-3 font-display text-4xl font-bold text-white">Funding for student businesses.</h2>
              {p.grantNote && <p className="mt-4 max-w-2xl text-on-dark-muted">{p.grantNote}</p>}
            </Reveal>
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {p.grants.map((g, i) => (
                <li key={g.school}>
                  <Reveal delay={i * 0.1}>
                    <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-8">
                      <p className="font-display text-4xl font-bold text-yellow">{g.amount}</p>
                      <p className="mt-3 text-on-dark">{g.school}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {p.campuses && (
        <section className="bg-white py-24">
          <div className="mx-auto max-w-[1240px] px-6">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-widest text-leaf-text">Campus visits</p>
              <h2 className="mt-3 font-display text-4xl font-bold text-forest">We are coming to your school.</h2>
            </Reveal>
          </div>
          <div className="mt-12">
            <Marquee
              duration={45}
              items={p.campuses.map((c) => (
                <span
                  key={c}
                  className="whitespace-nowrap rounded-full border border-line px-6 py-3 font-display text-lg text-forest"
                >
                  {c}
                </span>
              ))}
            />
          </div>
        </section>
      )}

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-leaf-text">Syllabus</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-forest">What you will cover</h2>
          </Reveal>
          <ol className="relative mt-14 max-w-3xl border-l-2 border-leaf/40 pl-8 md:pl-12">
            {p.syllabus.map((unit, i) => (
              <li key={unit.title} className="relative pb-14 last:pb-0">
                <Reveal delay={i * 0.1}>
                  <span
                    aria-hidden="true"
                    className="absolute -left-[42px] top-1 size-5 rounded-full bg-brand md:-left-[58px]"
                  />
                  <p className="text-sm font-semibold uppercase tracking-widest text-leaf-text">{unit.label}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-forest">{unit.title}</h3>
                  {unit.lessons && (
                    <ul className="mt-5 space-y-3">
                      {unit.lessons.map((l) => (
                        <li key={l} className="rounded-xl bg-white px-5 py-3 text-sm text-ink-soft shadow-sm">
                          {l}
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SchoolBanner />
    </main>
  );
}