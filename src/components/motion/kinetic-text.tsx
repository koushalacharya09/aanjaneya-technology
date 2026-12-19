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
        "m-0 max-w-[15ch] text-balance text-[clamp(2.6rem,5.8vw,5.25rem)] font-extrabold leading-[1.03] tracking-[-0.035em]",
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
            initial={reduceMotion === true ? false : { y: "105%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: reduceMotion === true ? 0 : 0.52,
              delay: reduceMotion === true ? 0 : 0.03 + i * 0.03,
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
