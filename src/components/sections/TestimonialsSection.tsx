"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonialPortrait, testimonials } from "@/lib/content";
import { sectionIds } from "@/lib/site";
import { initials, toneBg } from "@/lib/utils";
import { AnimatedImage } from "@/components/ui/AnimatedImage";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** "The Wall We've Broken" — portrait panel + quote cards. */
export function TestimonialsSection() {
  return (
    <section id={sectionIds.testimonials} aria-labelledby="testimonials-title" className="bg-white pt-24 lg:pt-[110px]">
      <Container className="flex flex-col lg:flex-row lg:items-stretch">
        <div className="group relative min-h-[300px] overflow-hidden rounded-t-3xl lg:min-h-[440px] lg:flex-[1_1_340px] lg:rounded-l-3xl lg:rounded-tr-none">
          <AnimatedImage
            media={testimonialPortrait}
            reveal
            className="absolute inset-0"
            sizes="(min-width: 1024px) 33vw, 100vw"
            artVariant={0}
            figure={62}
          />
        </div>
        <div className="min-w-0 rounded-b-3xl bg-forest px-6 py-12 text-white sm:px-12 sm:py-14 lg:flex-[2_1_560px] lg:rounded-r-3xl lg:rounded-bl-none">
          <SectionHeading
            id="testimonials-title"
            surface="dark"
            eyebrow="Testimonials"
            title="The Wall We’ve Broken."
            titleClassName="text-[clamp(28px,3vw,40px)]"
          />
          <div className="mt-9 grid gap-4.5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.figure
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
                className="flex flex-col gap-4 rounded-[14px] bg-white p-6 text-forest transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-card motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <Quote aria-hidden="true" className="size-7 fill-brand text-brand" />
                <blockquote className="flex-1 text-[15px] leading-relaxed text-ink-soft">
                  <p>“{t.quote}”</p>
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`grid size-10 place-items-center rounded-full text-[13px] font-semibold ${toneBg[t.tone]}`}
                  >
                    {initials(t.name)}
                  </span>
                  <span>
                    <strong className="block font-display text-[15px]">{t.name}</strong>
                    <span className="text-[13px] text-ink-muted">{t.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
