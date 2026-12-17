export type AuditScores = {
  url: string;
  performance: number | null;
  seo: number | null;
  accessibility: number | null;
  bestPractices: number | null;
  strategy: "pagespeed" | "fallback";
  summary: string;
};

type PsiCategory = { score?: number };

const cache = new Map<string, { at: number; data: AuditScores }>();
const TTL = 24 * 60 * 60 * 1000;

function summarize(scores: Omit<AuditScores, "summary" | "strategy">): string {
  const parts = [
    scores.performance != null ? `Performance ${scores.performance}` : null,
    scores.seo != null ? `SEO ${scores.seo}` : null,
    scores.accessibility != null ? `Accessibility ${scores.accessibility}` : null,
    scores.bestPractices != null ? `Best practices ${scores.bestPractices}` : null,
  ].filter(Boolean);
  return `Scores (0–100): ${parts.join(", ")}. This is a machine read of public signals — not a redesign proposal. Unlock a fuller brief after WhatsApp or email opt-in.`;
}

export async function runWebsiteAudit(rawUrl: string): Promise<AuditScores> {
  let url = rawUrl.trim();
  if (!/^https?:\/\//i.test(url)) url = `https://${url}`;

  const cached = cache.get(url);
  if (cached && Date.now() - cached.at < TTL) return cached.data;

  const endpoint =
    `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}` +
    `&category=performance&category=seo&category=accessibility&category=best-practices&strategy=mobile`;

  try {
    const res = await fetch(endpoint, { next: { revalidate: 86400 } });
    if (!res.ok) throw new Error(`PSI ${res.status}`);
    const json = (await res.json()) as {
      lighthouseResult?: { categories?: Record<string, PsiCategory> };
    };
    const cats = json.lighthouseResult?.categories ?? {};
    const base = {
      url,
      performance: Math.round((cats.performance?.score ?? 0) * 100) || null,
      seo: Math.round((cats.seo?.score ?? 0) * 100) || null,
      accessibility: Math.round((cats.accessibility?.score ?? 0) * 100) || null,
      bestPractices: Math.round((cats["best-practices"]?.score ?? 0) * 100) || null,
    };
    const data: AuditScores = {
      ...base,
      strategy: "pagespeed",
      summary: summarize(base),
    };
    cache.set(url, { at: Date.now(), data });
    return data;
  } catch {
    const base = {
      url,
      performance: null,
      seo: null,
      accessibility: null,
      bestPractices: null,
    };
    const data: AuditScores = {
      ...base,
      strategy: "fallback",
      summary:
        "PageSpeed could not be reached for this URL right now. Share the link on WhatsApp and we will run a manual pass — indicative scores only after a successful fetch.",
    };
    cache.set(url, { at: Date.now(), data });
    return data;
  }
}
