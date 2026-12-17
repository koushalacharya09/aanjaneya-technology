/** Indicative starting ranges — code calculates; LLM may only explain. */
export const rateTable = {
  currencyNote: "Indicative starting ranges. Not a quote. Final price follows a written scope.",
  models: [
    {
      id: "fixed",
      name: "Fixed scope",
      inr: "Starting from ₹1.5L",
      usd: "From $2,000",
      note: "Bounded marketing site or single workflow. Changes are change-ordered.",
    },
    {
      id: "dedicated",
      name: "Dedicated team",
      inr: "Starting from ₹2.5L / month",
      usd: "From $3,000 / month",
      note: "Named pod + your product owner. Backlog you reorder.",
    },
    {
      id: "retainer",
      name: "Retainer",
      inr: "Starting from ₹40k / month",
      usd: "From $500 / month",
      note: "Live site or system capacity with a named owner.",
    },
  ],
  lineItems: [
    { id: "brochure", label: "Brochure / marketing site (up to 8 pages)", inrMin: 80000, inrMax: 250000, usdMin: 1000, usdMax: 3000 },
    { id: "marketing-cms", label: "Marketing site + CMS + SEO structure", inrMin: 150000, inrMax: 600000, usdMin: 2000, usdMax: 7500 },
    { id: "ecommerce", label: "Ecommerce / catalogue with checkout or RFQ", inrMin: 300000, inrMax: 1500000, usdMin: 4000, usdMax: 18000 },
    { id: "portal", label: "Custom portal / workflow software", inrMin: 800000, inrMax: 4000000, usdMin: 10000, usdMax: 50000 },
    { id: "rag", label: "Internal RAG assistant (pilot)", inrMin: 250000, inrMax: 900000, usdMin: 3000, usdMax: 11000 },
    { id: "automation", label: "WhatsApp / CRM automation slice", inrMin: 120000, inrMax: 500000, usdMin: 1500, usdMax: 6000 },
    { id: "data-bi", label: "Data pipeline + BI dashboard", inrMin: 200000, inrMax: 800000, usdMin: 2500, usdMax: 10000 },
    { id: "seo-retainer", label: "SEO / content retainer (monthly)", inrMin: 40000, inrMax: 150000, usdMin: 500, usdMax: 1800 },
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
