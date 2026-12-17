"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import type { NavItem } from "@/types";
import { mainNav, sectionIds, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useScrolled } from "@/hooks/useScrolled";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/ButtonLink";

const ease = [0.2, 0.7, 0.2, 1] as const;

/** Desktop dropdown: a disclosure button + panel. Opens on click or hover. */
function DesktopDropdown({ item, open, onOpenChange }: { item: NavItem; open: boolean; onOpenChange: (open: boolean) => void }) {
  const panelId = useId();
  return (
    <li className="relative" onMouseEnter={() => onOpenChange(true)} onMouseLeave={() => onOpenChange(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onOpenChange(!open)}
        className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-forest transition-colors hover:text-brand"
      >
        {item.label}
        <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-200", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease }}
            className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-2"
          >
            <ul className="rounded-xl border border-line bg-white p-2 shadow-card">
              {/* <li>
                <a
                  href={item.href}
                  onClick={() => onOpenChange(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-forest hover:bg-mist"
                >
                  {item.label} overview
                </a>
              </li> */}
              {item.children?.map((child) => (
                <li key={child.label}>
                  <a
                    href={child.href}
                    onClick={() => onOpenChange(false)}
                    className="block rounded-lg px-3 py-2.5 hover:bg-mist"
                  >
                    <span className="block text-sm font-semibold text-forest">{child.label}</span>
                    {child.description && <span className="block text-[13px] text-ink-muted">{child.description}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function Navbar() {
  const scrolled = useScrolled();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // Close menus on Escape or a click outside the header.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  // Lock page scroll behind the mobile menu.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      ref={navRef}
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,box-shadow,border-color] duration-300",
        scrolled
          ? "border-line bg-white/95 shadow-[0_10px_30px_rgba(120,50,20,0.10)] backdrop-blur-md"
          : "border-line bg-white",
      )}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-[1240px] items-center gap-6 px-4 py-3.5 sm:px-6">
        <a href="#top" aria-label={`${siteConfig.name} — home`} className="shrink-0 rounded-lg text-[#000000] px-2.5 py-1.5">
          <Logo />
        </a>

        {/* Desktop links */}
        <ul className="hidden flex-1 items-center justify-center gap-6 lg:flex xl:gap-7">
          {mainNav.map((item) =>
            item.children ? (
              <DesktopDropdown
                key={item.label}
                item={item}
                open={openMenu === item.label}
                onOpenChange={(open) => setOpenMenu(open ? item.label : null)}
              />
            ) : (
              // <li key={item.label}>
              //   <a
              //     href={item.href}
              //     className={cn(
              //       "inline-flex min-h-11 items-center text-sm font-medium transition-colors hover:text-brand",
              //       item.label === "Home" ? "text-brand" : "text-forest",
              //     )}
              //     aria-current={item.label === "Home" ? "page" : undefined}
              //   >
              //     {item.label}
              //   </a>
              // </li>
              <li key={item.label}>
  <a
    href={item.href}
    aria-current={pathname === item.href ? "page" : undefined}
    className={cn(
      "inline-flex min-h-11 items-center text-sm font-medium transition-colors hover:text-brand",
      pathname === item.href ? "text-brand" : "text-forest",
    )}
  >
    {item.label}
  </a>
</li>
            ),
          )}
        </ul>

        <div className="ml-auto hidden items-center gap-3 lg:ml-0 lg:flex">
  {siteConfig.portalUrl && (
    <a href={siteConfig.portalUrl} className="inline-flex min-h-11 items-center px-1 text-sm font-medium text-forest hover:text-brand">
      Portal
    </a>
  )}
  <Link href="/login" className="inline-flex min-h-11 items-center justify-center rounded-md border border-brand px-4 text-sm font-semibold text-forest hover:bg-wash">
    Login
  </Link>
  <ButtonLink href="/register" size="sm" arrow>
    Get Started
  </ButtonLink>
</div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="ml-auto inline-flex size-11 items-center justify-center rounded-md text-forest hover:bg-wash lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 72px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease }}
            className="absolute inset-x-0 top-full overflow-y-auto border-t border-line bg-white shadow-[0_20px_40px_rgba(120,50,20,0.15)] lg:hidden"
          >
            <ul className="flex flex-col px-4 py-4 sm:px-6">
              {mainNav.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.3, ease }}
                  className="border-b border-line"
                >
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={mobileSection === item.label}
                        onClick={() => setMobileSection((s) => (s === item.label ? null : item.label))}
                        className="flex min-h-14 w-full items-center justify-between text-left font-display text-lg font-semibold text-forest"
                      >
                        {item.label}
                        <ChevronDown
                          aria-hidden="true"
                          className={cn("size-5 transition-transform", mobileSection === item.label && "rotate-180")}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileSection === item.label && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease }}
                            className="overflow-hidden pb-3"
                          >
                            {item.children.map((child) => (
                              <li key={child.label}>
                                <a
                                  href={child.href}
                                  onClick={closeMobile}
                                  className="flex min-h-11 flex-col justify-center rounded-lg px-3 py-2 text-forest hover:bg-wash hover:text-brand"
                                >
                                  <span className="text-[15px] font-medium">{child.label}</span>
                                  {child.description && (
                                    <span className="text-[13px] text-ink-muted">{child.description}</span>
                                  )}
                                </a>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <a
                      href={item.href}
                      onClick={closeMobile}
                      className="flex min-h-14 items-center font-display text-lg font-semibold text-forest"
                    >
                      {item.label}
                    </a>
                  )}
                </motion.li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 px-4 pb-8 sm:px-6">
              {siteConfig.portalUrl && (
                <a href={siteConfig.portalUrl} className="inline-flex min-h-11 items-center justify-center rounded-md border border-brand px-4 text-sm font-semibold text-forest hover:bg-wash">Portal / Login</a>
              )}
              <a
                href={`#${sectionIds.getStarted}`}
                onClick={closeMobile}
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-brand px-6 font-semibold text-forest"
              >
                Get Started →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}