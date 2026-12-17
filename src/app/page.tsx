import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsBar } from "@/components/sections/StatsBar";
import { FeaturedSection } from "@/components/sections/FeaturedSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { CompetitionSection } from "@/components/sections/CompetitionSection";
import { SimulationsSection } from "@/components/sections/SimulationsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { SchoolsSection } from "@/components/sections/SchoolsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <div id="top" className="overflow-x-clip">
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection />
        <StatsBar />
        <FeaturedSection />
        <PhilosophySection />
        <CompetitionSection />
        <SimulationsSection />
        <GallerySection />
        <SchoolsSection />
        <TestimonialsSection />
        <CTASection />
      </main>
    </div>
  );
}
