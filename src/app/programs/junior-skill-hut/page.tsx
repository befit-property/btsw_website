import type { Metadata } from "next";
import { JUNIOR } from "@/data/program";
import { CourseLibrary } from "@/components/programs/CourseLibrary";
import { ProgramHero } from "@/components/programs/ProgramHero";
import { SchoolBanner } from "@/components/programs/SchoolBanner";
import { TrailerPlayer } from "@/components/programs/TrailerPlayer";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: `${JUNIOR.title} | Beyond The School Wall`,
  description: JUNIOR.intro,
};

export default function JuniorSkillHutPage() {
  return (
    <main>
      <ProgramHero
        eyebrow={JUNIOR.eyebrow}
        title={JUNIOR.title}
        intro={JUNIOR.intro}
        chips={JUNIOR.features}
        primary={{ label: "Join the Junior Skill Hut", href: "/register" }}
        secondary={{ label: "Bring it to your school", href: "/bring-your-school" }}
        images={[{ tone: "bg-yellow" }, { tone: "bg-brand" }, { tone: "bg-leaf" }]}
      />

      <section className="bg-forest pb-24">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <TrailerPlayer youtubeId={JUNIOR.trailerYoutubeId} title={JUNIOR.title} />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-leaf-text">Course library</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-forest">Pick a track. Watch the trailer. See the outline.</h2>
          </Reveal>
          <div className="mt-12">
            <CourseLibrary courses={JUNIOR.courses} />
          </div>
        </div>
      </section>

      <SchoolBanner />
    </main>
  );
}