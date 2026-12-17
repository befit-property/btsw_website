import { ArrowUp, Mail, MessageCircle, MonitorPlay, Send } from "lucide-react";
import type { SocialLink } from "@/types";
import { sectionIds, siteConfig, socialLinks } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/ButtonLink";

const quickLinks = [
  { label: "About Us", href: `#${sectionIds.philosophy}` },
  { label: "Our Programs", href: `#${sectionIds.programs}` },
  { label: "Junior Skill Hut", href: `#${sectionIds.competition}` },
  { label: "Simulation Training Games for Studentss Arena", href: `#${sectionIds.simulations}` },
  { label: "Bring Your School", href: `#${sectionIds.schools}` },
  { label: "Student Stories", href: `#${sectionIds.testimonials}` },
];

const socialIcons: Record<SocialLink["icon"], typeof Mail> = {
  whatsapp: MessageCircle,
  youtube: MonitorPlay,
  telegram: Send,
  email: Mail,
};

const linkClass =
  "inline-flex min-h-8 items-center gap-2 text-sm text-[#CFE3DA] transition-colors hover:text-white";

export function Footer() {
  return (
    <footer id={sectionIds.contact} className="bg-night pt-20 text-[#B9CFC5]">
      <Container className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.2fr_1.1fr]">
        <div>
          <Logo className="text-[22px]" />
          <p className="mt-4 max-w-xs text-sm leading-[1.7]">
            Where Learning Meets Possibilities! Equipping the next generation with the tools for real-world execution.
          </p>
        </div>

        <nav aria-labelledby="footer-quick-links">
          <h2 id="footer-quick-links" className="mb-4 text-base font-semibold text-white">
            Quick Links
          </h2>
          <ul className="flex flex-col gap-1.5">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-base font-semibold text-white">Connect</h2>
          <ul className="flex flex-col gap-1.5">
            {socialLinks.map((link) => {
              const Icon = socialIcons[link.icon];
              const external = link.href.startsWith("http");
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`${linkClass} break-all`}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <Icon aria-hidden="true" className="size-4 shrink-0 text-mint" />
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-base font-semibold leading-snug text-white">
            Equipping You With What School Won’t Teach
          </h2>
          <ButtonLink href={`#${sectionIds.getStarted}`} size="sm" arrow>
            Get Started
          </ButtonLink>
        </div>
      </Container>

      <Container className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] py-5 text-[13px]">
        <p>
          © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
        </p>
        <a href="#top" className={linkClass}>
          Back to top <ArrowUp aria-hidden="true" className="size-4" />
        </a>
      </Container>
    </footer>
  );
}
