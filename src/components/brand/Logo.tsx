import Link from "next/link";

import { cn } from "@/lib/utils";
import { site } from "@/content/site";

type LogoProps = {
  className?: string;
  href?: string;
  variant?: "full" | "mark";
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
};

const heights = { sm: 32, md: 40, lg: 52 } as const;

function LogoWordmark({
  height,
  tone,
}: {
  height: number;
  tone: "light" | "dark";
}) {
  const src =
    tone === "dark" ? "/brand/logo-dark.png" : "/brand/logo-light.png";
  const width = Math.round(height * (925 / 208));
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={site.name}
      width={width}
      height={height}
      style={{ height, width: "auto" }}
      className="block max-w-full object-contain"
      decoding="async"
      loading="eager"
    />
  );
}

function LogoSvg({
  height,
  tone,
  markOnly,
}: {
  height: number;
  tone: "light" | "dark";
  markOnly?: boolean;
}) {
  const ink = tone === "dark" ? "#0A0F1C" : "#F4F1EA";
  const width = markOnly ? height : Math.round(height * (markOnly ? 1 : 5.6));
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={markOnly ? "0 0 64 64" : "0 0 360 64"}
      width={width}
      height={height}
      className="block h-auto max-w-full"
      aria-hidden="true"
    >
      <path
        fill={ink}
        fillRule="evenodd"
        d="M32 6 8 58h10.2l4.6-12.2h18.4L46 58h10.2L32 6Zm0 18.4 6.2 16.6H25.8L32 24.4Z"
      />
      <path
        fill="#F59E0B"
        d="M32 20.5c-1.6 3.2-2.6 4.4-4.2 5.6 1.7 1.6 2.3 3.6 1.8 5.6-2 .8-2.6 3.2-1.2 5.4 1.6-1.6 3-1.5 4.4.2 1.4-2.2.8-4.6-1.2-5.6-.4-2 .2-4 1.6-5.6-1.2-1.2-2.2-2.2-3.2-5.6Z"
      />
      {markOnly ? null : (
        <>
          <text
            x="68"
            y="36"
            fill={ink}
            fontFamily="Manrope, Segoe UI, Helvetica, Arial, sans-serif"
            fontSize="28"
            fontWeight="700"
            letterSpacing="-0.04em"
          >
            aanjaneya
          </text>
          <line x1="68" y1="44" x2="108" y2="44" stroke="#F59E0B" strokeWidth="1.25" />
          <text
            x="116"
            y="48"
            fill="#F59E0B"
            fontFamily="Manrope, Segoe UI, Helvetica, Arial, sans-serif"
            fontSize="9"
            fontWeight="600"
            letterSpacing="3.2"
          >
            TECHNOLOGY
          </text>
          <line x1="248" y1="44" x2="332" y2="44" stroke="#F59E0B" strokeWidth="1.25" />
        </>
      )}
    </svg>
  );
}

export function LogoMark({
  size = 36,
  className,
  tone = "light",
}: {
  tone?: "light" | "dark";
  size?: number;
  className?: string;
  animated?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <LogoSvg height={size} tone={tone} markOnly />
    </span>
  );
}

export function Logo({
  className,
  href = "/",
  variant = "full",
  tone = "light",
  size = "md",
}: LogoProps) {
  const height = variant === "mark" ? Math.round(heights[size] * 0.9) : heights[size];
  const inner = (
    <span className={cn("inline-flex items-center", className)}>
      {variant === "mark" ? (
        <LogoSvg height={height} tone={tone} markOnly />
      ) : (
        <LogoWordmark height={height} tone={tone} />
      )}
    </span>
  );

  if (!href) return inner;

  return (
    <Link href={href} aria-label={`${site.name} home`} className="shrink-0">
      {inner}
    </Link>
  );
}
