"use client";

import { ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { Game } from "@/types";
import { featuredSimulation, games } from "@/lib/content";
import { sectionIds, whatsappLink } from "@/lib/site";
import { AnimatedImage } from "@/components/ui/AnimatedImage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ImageCarousel } from "@/components/ui/ImageCarousel";
import { MediaArt } from "@/components/ui/MediaArt";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

function GameCard({ game }: { game: Game }) {
  return (
    <article className="group overflow-hidden rounded-[18px] border border-line bg-mist text-forest transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-card motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-1000 ease-out-soft group-hover:scale-[1.06] motion-reduce:transition-none">
          <MediaArt tone={game.tone} variant={3} figure={0} />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-forest/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
          {game.badge}
        </span>
      </div>
      {/* <div className="">
        <h3 className="text-base font-semibold leading-snug">{game.title}</h3>
        <p className="mt-2.5 text-[13px] text-ink-muted">
          {game.format} · {game.duration} · {game.price}
        </p> */}
      {/* </div> */}
    </article>
  );
}

  const dark =  "dark";


/** "Simulations & Strategic Games" — featured simulation + auto-moving games library. */
export function SimulationsSection() {
  const sim = featuredSimulation;
  return (
    <section id={sectionIds.simulations} aria-labelledby="simulations-title" className="bg-white pb-24 pt-24 lg:pb-[110px] lg:pt-[120px]">
      <Container>
         <p
                className={cn(
                  "text-[30px] font-bold uppercase text-center tracking-[0.12em]",
                  dark ? "text-mint" : "text-brand",
                )}
              >
Simulation Games for Students              </p>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="simulations-title"
            eyebrow=""
            title="Real decisions. Zero theory."
            intro="Practical game environments designed to sharpen situational awareness, long-range planning, and real-world negotiation."
            className="max-w-[620px]"
          />
          <Reveal delay={0.1}>
            <ButtonLink
              href={whatsappLink("Hello BTSW, I'd like to book a session in the Simulation Lab.")}
              variant="dark"
              arrow
            >
Enter Virtual Simulation
            </ButtonLink>
          </Reveal>
        </div>

        <motion.a
          href={whatsappLink(`Hello BTSW, I'd like to play "${sim.title}".`)}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
          className="group mt-12 flex flex-col overflow-hidden rounded-3xl bg-forest text-white transition-shadow duration-500 hover:shadow-card md:flex-row"
        >
          <div className="relative min-h-[280px] md:min-h-[360px] md:flex-[1.2_1_420px]">
            <AnimatedImage
              media={sim.media}
              className="absolute inset-0"
              sizes="(min-width: 768px) 55vw, 100vw"
              artVariant={2}
              figure={40}
              decorative
            />
            <span className="absolute left-5 top-5 rounded-full bg-sun px-3 py-1.5 text-xs font-bold uppercase text-forest">
              {sim.badge}
            </span>
          </div>
          <div className="flex flex-col justify-center gap-4 p-7 sm:p-11 md:flex-[1_1_380px]">
            <p className="flex flex-wrap items-center gap-x-1.5 text-sm font-semibold text-sun">
              <Star aria-hidden="true" className="size-4 fill-sun" />
              {sim.rating}
              <span className="font-normal text-on-dark">
                ({sim.reviews}) · {sim.duration} · {sim.price}
              </span>
            </p>
            <h3 className="text-[clamp(24px,2.4vw,32px)] font-bold leading-tight">{sim.title}</h3>
            <p className="text-base leading-[1.65] text-on-dark">{sim.body}</p>
            <span className="mt-1.5 inline-flex items-center gap-1.5 font-semibold text-mint">
              Play the simulation
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </motion.a>
      </Container>

      {/* <ImageCarousel
        className="mt-8"
        label="Games library"
        items={games}
        getKey={(g) => g.title}
        renderItem={(g) => <GameCard game={g} />}
        trackClassName="py-2 pb-6"
        durationS={50}
        controls
      /> */}
    </section>
  );
}
