"use client";

import { cn } from "@/lib/utils";

/**
 * Single <h1> rendered immediately on first paint for fast LCP and zero hidden-mask glitches.
 */
export function KineticHeadline({
  text,
  className,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <h1
      className={cn(
        "m-0 max-w-[15ch] text-balance text-[clamp(2.6rem,5.5vw,5rem)] font-extrabold leading-[1.04] tracking-[-0.035em]",
        className,
      )}
    >
      {text}
    </h1>
  );
}
