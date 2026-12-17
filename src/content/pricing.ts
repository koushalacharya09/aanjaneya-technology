/** Indicative starting ranges — INR is source of truth; USD ≈ INR ÷ 83, rounded. */
export const FX = {
  inrPerUsd: 83,
  label: "USD approx at ₹83 = $1, rounded",
} as const;

export function inrToUsdApprox(inr: number) {
  const raw = inr / FX.inrPerUsd;
  if (raw >= 5000) return Math.round(raw / 500) * 500;
  if (raw >= 1000) return Math.round(raw / 100) * 100;
  if (raw >= 200) return Math.round(raw / 50) * 50;
  return Math.round(raw / 10) * 10;
}

function usdBand(inrMin: number, inrMax: number) {
  return {
    usdMin: inrToUsdApprox(inrMin),
    usdMax: inrToUsdApprox(inrMax),
  };
}

export const rateTable = {
  currencyNote: `Indicative starting ranges. Not a quote. ${FX.label}. Final price follows a written scope.`,
  models: [
    {
      id: "fixed",
      name: "Fixed scope",
      inr: "Starting from ₹1.5L",
      usd: `Approx $${inrToUsdApprox(150_000).toLocaleString("en-US")}`,
      note: "Bounded marketing site or single workflow. Changes are change-ordered.",
    },
    {
      id: "dedicated",
      name: "Dedicated team",
      inr: "Starting from ₹2.5L / month",
      usd: `Approx $${inrToUsdApprox(250_000).toLocaleString("en-US")} / month`,
      note: "Named pod + your product owner. Backlog you reorder.",
    },
    {
      id: "retainer",
      name: "Retainer",
      inr: "Starting from ₹40k / month",
      usd: `Approx $${inrToUsdApprox(40_000).toLocaleString("en-US")} / month`,
      note: "Live site or system capacity with a named owner.",
    },
  ],
  lineItems: [
    {
      id: "brochure",
      label: "Brochure / marketing site (up to 8 pages)",
      inrMin: 80_000,
      inrMax: 250_000,
      ...usdBand(80_000, 250_000),
    },
    {
      id: "marketing-cms",
      label: "Marketing site + CMS + SEO structure",
      inrMin: 150_000,
      inrMax: 600_000,
      ...usdBand(150_000, 600_000),
    },
    {
      id: "ecommerce",
      label: "Ecommerce / catalogue with checkout or RFQ",
      inrMin: 300_000,
      inrMax: 1_500_000,
      ...usdBand(300_000, 1_500_000),
    },
    {
      id: "portal",
      label: "Custom portal / workflow software",
      inrMin: 800_000,
      inrMax: 4_000_000,
      ...usdBand(800_000, 4_000_000),
    },
    {
      id: "rag",
      label: "Internal RAG assistant (pilot)",
      inrMin: 250_000,
      inrMax: 900_000,
      ...usdBand(250_000, 900_000),
    },
    {
      id: "automation",
      label: "WhatsApp / CRM automation slice",
      inrMin: 120_000,
      inrMax: 500_000,
      ...usdBand(120_000, 500_000),
    },
    {
      id: "data-bi",
      label: "Data pipeline + BI dashboard",
      inrMin: 200_000,
      inrMax: 800_000,
      ...usdBand(200_000, 800_000),
    },
    {
      id: "seo-retainer",
      label: "SEO / content retainer (monthly)",
      inrMin: 40_000,
      inrMax: 150_000,
      ...usdBand(40_000, 150_000),
    },
  ],
} as const;

export const toolsWeUse = [
  "Next.js",
  "React",
  "TypeScript",
  "PostgreSQL",
  "Prisma",
  "Vercel",
  "GA4",
  "WhatsApp",
  "Power BI",
  "Python",
] as const;

export const namedProcess = {
  name: "Aanjaneya Delivery Loop",
  steps: [
    { number: "01", title: "Discover", description: "Problem, users, data, and whether we should take the work." },
    { number: "02", title: "Design", description: "Scope, non-goals, architecture sketch, and commercial shape." },
    { number: "03", title: "Build", description: "Staging URL, weekly note, one approver, reviewable slices." },
    { number: "04", title: "Grow", description: "Launch, handoff in your accounts, measure, then expand." },
  ],
} as const;

export const dataHandling = {
  title: "How we handle your data",
  items: [
    "Enquiry data is used to reply to you and to improve our delivery — not sold.",
    "WhatsApp updates only if you opt in. Reply STOP to withdraw.",
    "We do not invent prices, timelines, or discounts in chatbots.",
    "NDA available before sensitive files. Production access is least-privilege and revocable.",
    "We do not claim SOC 2 / ISO certifications we do not hold.",
  ],
} as const;

export const jaipurServiceSlugs = [
  "website-software-development",
  "digital-marketing-seo",
  "ai-automation",
  "data-science-analytics",
  "digital-transformation",
] as const;
