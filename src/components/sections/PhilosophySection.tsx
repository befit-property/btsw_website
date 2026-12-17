"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Lightbulb, Target } from "lucide-react";
import { philosophy } from "@/lib/content";
import { sectionIds } from "@/lib/site";
import { AnimatedImage } from "@/components/ui/AnimatedImage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = { lightbulb: Lightbulb, target: Target };

/** "Why Traditional School Isn't Enough" — layered photo collage + values. */
export function PhilosophySection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // The two frames drift in opposite directions for depth.
  const yA = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const yB = useTransform(scrollYProgress, [0, 1], [-30, 50]);
  const [first, second] = philosophy.media;

  return (
    <section id={sectionIds.philosophy} aria-labelledby="philosophy-title" className="overflow-hidden bg-white py-24 lg:py-[120px]">
      <Container className="flex flex-col gap-16 lg:flex-row lg:items-center lg:gap-[72px]">
        <div ref={ref} className="relative h-[420px] min-w-0 sm:h-[520px] lg:flex-1">
          <div aria-hidden="true" className="absolute -left-5 bottom-8 size-[220px] rounded-full bg-wash" />
          <div
            aria-hidden="true"
            className="absolute left-[62%] -top-3.5 size-[110px] rounded-tr-[40px] border-[14px] border-brand border-b-transparent border-l-transparent"
          />
          <motion.div style={{ y: yA }} className="group absolute left-6 top-5 h-[240px] w-[66%] sm:left-10 sm:h-[300px] sm:w-[62%]">
            <AnimatedImage
              media={first!}
              reveal
              className="h-full rounded-3xl border-[6px] border-white shadow-float"
              sizes="(min-width: 1024px) 380px, 66vw"
              figure={50}
              showCaption
            />
          </motion.div>
          <motion.div style={{ y: yB }} className="group absolute bottom-5 right-0 h-[220px] w-[62%] sm:h-[270px] sm:w-[58%]">
            <AnimatedImage
              media={second!}
              reveal
              className="h-full rounded-3xl border-[6px] border-white shadow-float"
              sizes="(min-width: 1024px) 340px, 62vw"
              figure={50}
              showCaption
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[22px] size-[110px] rounded-bl-[40px] border-[14px] border-brand border-r-transparent border-t-transparent"
          />
        </div>

        <div className="min-w-0 lg:flex-1">
          <SectionHeading
            id="philosophy-title"
            eyebrow={philosophy.eyebrow}
            title={philosophy.title}
            intro={philosophy.body}
          />
          <ul className="mt-8 flex flex-col gap-6">
            {philosophy.points.map((point, i) => {
              const Icon = icons[point.icon];
              return (
                <motion.li
                  key={point.title}
                  className="flex gap-4.5"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  <span className="grid size-[52px] flex-none place-items-center rounded-xl bg-wash">
                    <Icon aria-hidden="true" className="size-6 text-brand" />
                  </span>
                  <div>
                    <h3 className="text-[17px] font-bold">{point.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{point.body}</p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
          <Reveal delay={0.3} className="mt-9">
            <ButtonLink href={`#${sectionIds.competition}`} arrow>
              Explore Junior Skill Hut
            </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
