import { stats } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

/** "At a glance" strip that hangs off the bottom of the hero. */
export function StatsBar() {
  return (
    <section aria-label="At a glance" className="bg-mist">
      <Container>
        <Reveal y={16}>
          <dl className="grid grid-cols-2 rounded-b-2xl bg-white shadow-[0_18px_40px_rgba(14,42,33,0.08)] lg:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={cn(
                  "flex flex-col-reverse px-5 py-6 sm:px-7 sm:py-8",
                  i % 2 === 0 && "border-r border-[#E6EEEA]",
                  i < 2 && "border-b border-[#E6EEEA] lg:border-b-0",
                  i === 1 && "lg:border-r",
                )}
              >
                <dt className="mt-1 text-sm text-ink-muted">{stat.label}</dt>
                <dd className="font-display text-[32px] font-bold text-forest sm:text-[40px]">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
