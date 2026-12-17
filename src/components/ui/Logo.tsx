import { cn } from "@/lib/utils";

/** BTSW four-quadrant mark + wordmark. */
export function Logo({ className, markOnly = false }: { className?: string; markOnly?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-display text-xl font-bold ", className)}>
      <span aria-hidden="true" className="grid grid-cols-[14px_14px] gap-0.5">
        <span className="size-3.5 rounded-tl-[14px] bg-coral" />
        <span className="size-3.5 rounded-tr-[14px] bg-sun" />
        <span className="size-3.5 rounded-bl-[14px] bg-sky" />
        <span className="size-3.5 rounded-br-[14px] bg-leaf" />
      </span>
      {!markOnly && <span>BTSW.</span>}
    </span>
  );
}
