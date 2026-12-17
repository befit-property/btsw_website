import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "light" | "dark" | "outline-strong";
type Size = "md" | "sm";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-[#1f8c5f]",
  dark: "bg-forest text-white hover:bg-[#163a2e]",
  light: "bg-white text-forest hover:bg-mist",
  outline: "border border-white/35 text-white hover:border-white/70 hover:bg-white/5",
  "outline-strong": "border border-white/50 text-white hover:border-white hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "min-h-12 px-6 py-3.5 text-[15px]",
  sm: "min-h-11 px-5 py-2.5 text-sm",
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  icon?: ReactNode;
  className?: string;
  ariaLabel?: string;
}

const isExternal = (href: string) => /^(https?:)?\/\//.test(href);

/**
 * Call-to-action styled as a button but rendered as a real link.
 * External links open in a new tab with safe `rel` attributes.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  icon,
  className,
  ariaLabel,
}: ButtonLinkProps) {
  const external = isExternal(href);
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group inline-flex items-center justify-center gap-2.5 rounded-md font-semibold transition duration-200 ease-out-soft hover:-translate-y-px active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {icon}
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
        />
      )}
    </a>
  );
}
