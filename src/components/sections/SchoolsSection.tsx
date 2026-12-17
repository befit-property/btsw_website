"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck } from "lucide-react";
import { partnerSchools, schoolPrograms } from "@/lib/content";
import { mailtoLink, sectionIds, whatsappLink } from "@/lib/site";
import { cn, initials } from "@/lib/utils";
import { AnimatedImage } from "@/components/ui/AnimatedImage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ImageCarousel } from "@/components/ui/ImageCarousel";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ease = [0.2, 0.7, 0.2, 1] as const;

/** "For Schools" — tabbed school programmes + trusted-by marquee. */
export function SchoolsSection() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const program = schoolPrograms[active]!;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + schoolPrograms.length) % schoolPrograms.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id={sectionIds.schools} aria-labelledby="schools-title" className="relative overflow-hidden bg-forest pt-24 text-white lg:pt-[120px] py-20">
      <Container>
        <SectionHeading
          id="schools-title"
          surface="dark"
          eyebrow="For Schools"
          title="Bring World-Class Business & Future Skills Directly into Your School."
          titleClassName="max-w-[820px]"
          intro={
            <span className="block max-w-[760px]">
              We partner with visionary school owners and principals to deploy turnkey modern curricula in business,
              trade skills, and applied technology — complete with teacher facilitation, student toolkits, and tangible
              portfolio projects.
            </span>
          }
        />

        <div role="tablist" aria-label="School programs" onKeyDown={onKeyDown} className="mt-9 flex flex-wrap gap-2.5">
          {schoolPrograms.map((p, i) => {
            const selected = i === active;
            return (
              <button
                key={p.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`school-tab-${p.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`school-panel-${p.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  "relative min-h-11 rounded-full px-5 py-3 text-sm font-semibold transition-colors",
                  selected ? "text-forest" : "border border-white/30 text-white hover:border-white/60",
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="school-tab-pill"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{p.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={program.id}
            id={`school-panel-${program.id}`}
            role="tabpanel"
            aria-labelledby={`school-tab-${program.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease }}
            className="mt-11 flex flex-col gap-14 lg:flex-row lg:items-center"
          >
            <div className="min-w-0 lg:flex-[1_1_440px]">
              <h3 className="text-2xl font-bold leading-snug">{program.headline}</h3>
              <p className="mt-3.5 text-[15px] leading-[1.7] text-on-dark">{program.body}</p>
              <p className="mb-3 mt-6 text-[13px] font-semibold tracking-[0.1em] text-mint">TURNKEY STUDENT DELIVERABLES</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {program.deliverables.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.4, ease }}
                    className="flex items-start gap-3 rounded-[10px] bg-white/5 px-4 py-3.5 text-sm leading-normal"
                  >
                    <CircleCheck aria-hidden="true" className="mt-px size-5 flex-none text-leaf" />
                    {item}
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <ButtonLink href={mailtoLink(`School enrolment: ${program.label}`)} arrow>
                  Enrol your school now
                </ButtonLink>
                <ButtonLink
                  href={whatsappLink(`Hello BTSW, I'd like to book a strategy call about ${program.label} for my school.`)}
                  variant="outline"
                >
                  Book a Strategy Call
                </ButtonLink>
              </div>
            </div>
            <div className="group relative h-[340px] min-w-0 sm:h-[460px] lg:flex-[1_1_400px]">
              <AnimatedImage
                media={program.media}
                kenBurns
                className="h-full rounded-3xl"
                sizes="(min-width: 1024px) 45vw, 100vw"
                artVariant={2}
                figure={48}
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-[14px] bg-white px-4.5 py-3.5 text-forest shadow-[0_14px_30px_rgba(0,0,0,0.18)] sm:right-auto">
                <p className="text-xs text-ink-muted">{program.lab}</p>
                <p className="mt-1 font-display text-[15px] font-semibold">{program.label}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>

      {/* <div className="mt-24 bg-night py-8">
        <p className="mb-5 px-4 text-center text-[13px] font-semibold tracking-[0.12em] text-on-dark-muted">
          TRUSTED BY LEADING PARTNER SCHOOLS ACROSS LAGOS &amp; NIGERIA
        </p>
        <ImageCarousel
          label="Partner schools"
          items={partnerSchools}
          getKey={(s) => s}
          durationS={30}
          surface="dark"
          renderItem={(name) => (
            <span className="mx-7 flex items-center gap-3 whitespace-nowrap font-display text-lg font-semibold text-[#E4EFEA]">
              <span aria-hidden="true" className="grid size-[34px] place-items-center rounded-full bg-mint/15 text-xs text-mint">
                {initials(name)}
              </span>
              {name}
            </span>
          )}
        />
      </div> */}
    </section>
  );
}
