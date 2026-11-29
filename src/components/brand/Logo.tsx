"use client";

import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { site } from "@/content/site";

/** Official logo lockup (user-provided artwork) */
const LOGO_W = 1024;
const LOGO_H = 341;
const LOGO_SRC = "/brand/logo.png";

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

function LogoGraphic({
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
  return (
    <Image
      src={LOGO_SRC}
      alt={title ?? ""}
      width={width}
      height={height}
      className={cn("h-auto w-auto max-w-full object-contain object-left", className)}
      priority
    />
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
  return <LogoGraphic width={w} height={h} className={className} />;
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
      <LogoGraphic width={width} height={height} title={site.name} />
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
