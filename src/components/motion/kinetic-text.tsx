"use client";

import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

/**
 * One real <h1> with plain text. Animated words are a visual overlay only
 * (aria-hidden) so the headline appears once in the document outline/text.
 */
export function KineticHeadline({
  text,
  className,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  const reduceMotion = useReducedMotion();
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <div className={cn("relative", className)}>
      <h1 className="text-display m-0 text-inherit opacity-0 select-none">
        {text}
      </h1>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-wrap content-start gap-x-[0.3em] gap-y-[0.12em] [perspective:900px]"
      >
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden align-bottom"
          >
            <motion.span
              className="inline-block"
              initial={
                reduceMotion === true
                  ? false
                  : { y: "110%", rotateX: -55, opacity: 0 }
              }
              animate={{ y: "0%", rotateX: 0, opacity: 1 }}
              transition={{
                duration: 0.75,
                delay: 0.06 + i * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: "bottom center", transformStyle: "preserve-3d" }}
            >
              {word}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </div>
    </div>
  );
}
