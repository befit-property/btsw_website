"use client";

import { motion } from "framer-motion";
import { mailtoLink, sectionIds, whatsappLink } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

/** Final call to action, overlapping the footer. */
export function CTASection() {
  return (
    <section
      id={sectionIds.getStarted}
      aria-labelledby="cta-title"
      className="bg-[linear-gradient(#fff_50%,var(--color-night)_50%)] pt-24 lg:pt-[110px]"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
          className="relative overflow-hidden rounded-3xl bg-brand px-6 py-14 text-center text-white sm:px-12 sm:py-16"
        >
          <motion.div
            aria-hidden="true"
            className="absolute -left-20 -top-24 size-[260px] rounded-full border-[40px] border-white/[0.08]"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          />
          <div aria-hidden="true" className="absolute -bottom-20 -right-12 size-[200px] rounded-full bg-sun/[0.18]" />
          <h2 id="cta-title" className="relative text-[clamp(28px,3.4vw,46px)] font-bold leading-[1.15]">
            The World Won’t Wait For Your Certificate.
          </h2>
          <p className="relative mx-auto mt-4 max-w-[560px] text-[17px] leading-relaxed text-[#E1F2EA]">
            Join the community of 800+ resourceful students rewriting the rules of success in Nigeria.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3.5">
            <ButtonLink href={whatsappLink("Hello BTSW, I'd like to join the Junior Skill Hut.")} variant="light">
              Join Junior Skill Hut
            </ButtonLink>
            <ButtonLink href={`#${sectionIds.schools}`} variant="dark">
              Bring BTSW to Your School
            </ButtonLink>
            <ButtonLink href={mailtoLink("Student registration enquiry")} variant="outline-strong">
              Register to our Schools
            </ButtonLink>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
