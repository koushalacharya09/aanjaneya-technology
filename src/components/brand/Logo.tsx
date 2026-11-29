"use client";

import { useId } from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { site } from "@/content/site";

/** Intrinsic ratio of the official horizontal logo */
const LOGO_W = 1024;
const LOGO_H = 341;

type LogoProps = {
  className?: string;
  href?: string;
  variant?: "full" | "mark";
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
};

const heights = {
  sm: 40,
  md: 48,
  lg: 58,
} as const;

function widthFor(height: number) {
  return Math.round((height * LOGO_W) / LOGO_H);
}

/** SVG brand lockup — replaces raster logo.jpg in UI */
function LogoSvg({
  width,
  height,
  className,
  title,
}: {
  width: number;
  height: number;
  className?: string;
  title?: string;
}) {
  const gradId = useId().replace(/:/g, "");
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${LOGO_W} ${LOGO_H}`}
      width={width}
      height={height}
      className={cn("h-auto w-auto max-w-full object-contain object-left", className)}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      <rect width={LOGO_W} height={LOGO_H} fill="#5c0a12" />
      <g transform="translate(72 58)">
        <path
          fill="#f7f3ee"
          d="M112 210 L56 48 H88 L128 168 L168 48 H200 L144 210 Z"
        />
        <path
          fill={`url(#${gradId})`}
          d="M128 42 L118 78 L108 70 L118 118 L108 148 L128 128 L148 148 L138 118 L148 70 L138 78 Z"
        />
        <path fill={`url(#${gradId})`} d="M128 128 L122 210 H134 Z" />
      </g>
      <text
        x="300"
        y="168"
        fill="#f7f3ee"
        fontFamily="Manrope,Segoe UI,Helvetica,Arial,sans-serif"
        fontSize="72"
        fontWeight="700"
        letterSpacing="-1.5"
      >
        aanjaneya
      </text>
      <line x1="300" y1="210" x2="430" y2="210" stroke="#e8a317" strokeWidth="2" />
      <text
        x="448"
        y="218"
        fill="#e8a317"
        fontFamily="Manrope,Segoe UI,Helvetica,Arial,sans-serif"
        fontSize="22"
        fontWeight="600"
        letterSpacing="8"
      >
        TECHNOLOGY
      </text>
      <line x1="692" y1="210" x2="900" y2="210" stroke="#e8a317" strokeWidth="2" />
      <defs>
        <linearGradient
          id={gradId}
          x1="108"
          y1="42"
          x2="148"
          y2="210"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#f97316" />
          <stop offset="1" stopColor="#dc2626" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function LogoMark({
  size = 36,
  className,
}: {
  tone?: "light" | "dark";
  size?: number;
  className?: string;
  animated?: boolean;
}) {
  const h = size;
  const w = widthFor(h);
  return <LogoSvg width={w} height={h} className={className} />;
}

export function Logo({
  className,
  href = "/",
  variant = "full",
  size = "md",
}: LogoProps) {
  const height = variant === "mark" ? Math.round(heights[size] * 0.9) : heights[size];
  const width = widthFor(height);

  const inner = (
    <span
      className={cn(
        "inline-flex min-h-11 max-w-[min(100%,16rem)] items-center focus-visible:outline-none sm:max-w-none",
        className,
      )}
    >
      <LogoSvg width={width} height={height} title={site.name} />
    </span>
  );

  if (!href) {
    return inner;
  }

  return (
    <Link href={href} aria-label={`${site.name} home`} className="shrink-0">
      {inner}
    </Link>
  );
}
