import { programs } from "@/lib/content";
import { sectionIds } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ContentCard } from "@/components/ui/ContentCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
  const dark =  "dark";

/** "Our Programs" — the four learning pillars. */
export function FeaturedSection() {
  return (
    <section id={sectionIds.programs} aria-labelledby="programs-title" className="bg-mist py-24 lg:pb-[20px] lg:pt-[10px]">
      <Container>
         <p
                className={cn(
                  "text-[40px] font-bold uppercase text-center tracking-[0.12em]",
                  dark ? "text-mint" : "text-brand",
                )}
              >
                Our Programs
              </p>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="programs-title"
            eyebrow=""
            title="Four pillars that take learning beyond the classroom."
            className="max-w-[640px]"
          />
          <Reveal delay={0.1} className="max-w-[420px]">
            <p className="text-base leading-[1.65] text-ink-muted">
              Actionable learning ecosystems designed to bridge academic theory with real-world industry,
              entrepreneurship, trade skills, and strategic game theory.
            </p>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program, i) => (
            <ContentCard key={program.num} program={program} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
