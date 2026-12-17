export type LeadScoreInput = {
  budget?: string | null;
  timeline?: string | null;
  email?: string | null;
  whatsappOptIn?: boolean;
  auditRun?: boolean;
  pagesViewed?: number;
  description?: string | null;
};

export type LeadScoreResult = {
  score: number;
  band: "hot" | "warm" | "cold";
  reasons: string[];
};

const FREE_MAIL = /(gmail|yahoo|hotmail|outlook|icloud|proton)\./i;

export function scoreLead(input: LeadScoreInput): LeadScoreResult {
  let score = 0;
  const reasons: string[] = [];

  if (input.budget && /2L\+|₹2L|75000|75k/i.test(input.budget)) {
    score += 25;
    reasons.push("Budget band suggests room for a scoped build");
  } else if (input.budget && /25k|Under/i.test(input.budget)) {
    score += 5;
    reasons.push("Lower budget band");
  } else if (input.budget) {
    score += 12;
    reasons.push("Budget stated");
  }

  if (input.timeline && /3|month|asap|urgent|week/i.test(input.timeline)) {
    score += 20;
    reasons.push("Timeline under ~3 months or urgent");
  }

  if (input.email && !FREE_MAIL.test(input.email)) {
    score += 20;
    reasons.push("Company email domain");
  } else if (input.email) {
    score += 5;
    reasons.push("Personal email");
  }

  if (input.whatsappOptIn) {
    score += 15;
    reasons.push("WhatsApp opt-in");
  }

  if (input.auditRun) {
    score += 15;
    reasons.push("Ran AI website audit");
  }

  if ((input.pagesViewed ?? 0) >= 3) {
    score += 10;
    reasons.push("Viewed multiple pages");
  }

  if ((input.description?.length ?? 0) > 80) {
    score += 10;
    reasons.push("Detailed brief");
  }

  const band = score >= 60 ? "hot" : score >= 35 ? "warm" : "cold";
  return { score, band, reasons };
}
