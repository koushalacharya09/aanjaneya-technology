"use client";

import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

/**
 * Single <h1>. Words animate in place so the headline string exists once.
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
    <h1
      className={cn(
        "text-display m-0 max-w-[16ch] text-balance text-inherit",
        className,
      )}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={reduceMotion === true ? false : { y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: reduceMotion === true ? 0 : 0.55,
              delay: reduceMotion === true ? 0 : 0.04 + i * 0.035,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
