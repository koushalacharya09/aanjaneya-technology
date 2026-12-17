import { rateTable } from "@/content/pricing";

export type EstimateLine = {
  id: string;
  label: string;
  inrMin: number;
  inrMax: number;
  usdMin: number;
  usdMax: number;
};

const KEYWORDS: { id: (typeof rateTable.lineItems)[number]["id"]; keys: string[] }[] = [
  { id: "brochure", keys: ["brochure", "landing", "simple site", "5 page", "basic website"] },
  { id: "marketing-cms", keys: ["cms", "marketing site", "seo", "blog", "company website"] },
  { id: "ecommerce", keys: ["ecommerce", "shopify", "catalogue", "rfq", "store"] },
  { id: "portal", keys: ["portal", "saas", "custom software", "workflow", "dashboard app"] },
  { id: "rag", keys: ["rag", "chatbot", "assistant", "knowledge base", "llm"] },
  { id: "automation", keys: ["whatsapp", "automation", "crm", "zapier", "workflow bot"] },
  { id: "data-bi", keys: ["data", "analytics", "bi", "power bi", "forecast", "pipeline"] },
  { id: "seo-retainer", keys: ["seo retainer", "monthly seo", "content retainer"] },
];

export function estimateFromBrief(brief: string) {
  const lower = brief.toLowerCase();
  const matched: EstimateLine[] = [];

  for (const rule of KEYWORDS) {
    if (rule.keys.some((k) => lower.includes(k))) {
      const row = rateTable.lineItems.find((l) => l.id === rule.id);
      if (row) matched.push({ ...row });
    }
  }

  if (matched.length === 0) {
    const fallback = rateTable.lineItems.find((l) => l.id === "marketing-cms")!;
    matched.push({ ...fallback });
  }

  const inrMin = matched.reduce((sum, l) => sum + l.inrMin, 0);
  const inrMax = matched.reduce((sum, l) => sum + l.inrMax, 0);
  const usdMin = matched.reduce((sum, l) => sum + l.usdMin, 0);
  const usdMax = matched.reduce((sum, l) => sum + l.usdMax, 0);

  return {
    lines: matched,
    inrMin,
    inrMax,
    usdMin,
    usdMax,
    label: rateTable.currencyNote,
    explanation: `Mapped your brief to ${matched.map((m) => m.label).join("; ")}. Ranges come from our rate table (USD approx at ₹83 = $1) — indicative, not a quote.`,
  };
}

export function formatInr(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatUsd(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}
