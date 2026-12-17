import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

/** Centred 1240px content column with responsive side gutters. */
export function Container({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-4 sm:px-6", className)} {...props} />;
}
