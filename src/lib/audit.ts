export type AuditCheck = {
  category: "Performance" | "SEO" | "Accessibility" | "Best Practices";
  label: string;
  status: "pass" | "warn" | "fail";
  detail: string;
};

export type AuditScores = {
  url: string;
  performance: number | null;
  seo: number | null;
  accessibility: number | null;
  bestPractices: number | null;
  strategy: "pagespeed" | "live-html" | "fallback";
  responseTimeMs?: number;
  summary: string;
  checks?: AuditCheck[];
};

type PsiCategory = { score?: number };

const cache = new Map<string, { at: number; data: AuditScores }>();
const TTL = 60 * 60 * 1000; // 1 hour

function clamp(n: number) {
  return Math.max(0, Math.min(100, Math.round(n)));
}

function summarize(
  scores: Pick<
    AuditScores,
    "performance" | "seo" | "accessibility" | "bestPractices"
  >,
  strategy: AuditScores["strategy"],
): string {
  const parts = [
    scores.performance != null ? `Performance ${scores.performance}` : null,
    scores.seo != null ? `SEO ${scores.seo}` : null,
    scores.accessibility != null ? `Accessibility ${scores.accessibility}` : null,
    scores.bestPractices != null ? `Best practices ${scores.bestPractices}` : null,
  ].filter(Boolean);
  const sourceLabel =
    strategy === "pagespeed"
      ? "Google PageSpeed mobile signals"
      : "live HTTP & HTML technical scan";
  return `Scores (0–100) from ${sourceLabel}: ${parts.join(", ")}. Share this result on WhatsApp for a human review with priority fixes.`;
}

async function runLiveHtmlAudit(url: string): Promise<AuditScores> {
  const started = Date.now();
  const res = await fetch(url, {
    redirect: "follow",
    signal: AbortSignal.timeout(8000),
    headers: {
      "user-agent":
        "Mozilla/5.0 (compatible; AanjaneyaAuditBot/1.0; +https://aanjaneya-technology.vercel.app/audit)",
      accept: "text/html,application/xhtml+xml",
    },
  });
  const ttfbMs = Date.now() - started;
  const finalUrl = res.url || url;
  const html = await res.text();
  const htmlKb = Math.round(Buffer.byteLength(html, "utf8") / 1024);

  const checks: AuditCheck[] = [];

  // --- Performance (real TTFB + HTML size + compression) ---
  let perf = 100;
  if (ttfbMs > 2500) {
    perf -= 40;
    checks.push({
      category: "Performance",
      label: "Server response time",
      status: "fail",
      detail: `${ttfbMs}ms — slow initial server response (>2.5s).`,
    });
  } else if (ttfbMs > 900) {
    perf -= 18;
    checks.push({
      category: "Performance",
      label: "Server response time",
      status: "warn",
      detail: `${ttfbMs}ms — acceptable, aim for under 600ms.`,
    });
  } else {
    checks.push({
      category: "Performance",
      label: "Server response time",
      status: "pass",
      detail: `${ttfbMs}ms — fast initial response.`,
    });
  }

  if (htmlKb > 250) {
    perf -= 20;
    checks.push({
      category: "Performance",
      label: "HTML document size",
      status: "warn",
      detail: `${htmlKb} KB — heavy initial HTML payload.`,
    });
  } else {
    checks.push({
      category: "Performance",
      label: "HTML document size",
      status: "pass",
      detail: `${htmlKb} KB — lean initial HTML.`,
    });
  }

  const scriptCount = (html.match(/<script\b/gi) ?? []).length;
  if (scriptCount > 25) {
    perf -= 14;
    checks.push({
      category: "Performance",
      label: "Script tags",
      status: "warn",
      detail: `${scriptCount} scripts detected — can delay mobile interactivity.`,
    });
  }

  // --- SEO (real HTML tags) ---
  let seo = 100;
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const titleText = titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim() : "";
  if (!titleText) {
    seo -= 25;
    checks.push({
      category: "SEO",
      label: "Page <title>",
      status: "fail",
      detail: "Missing <title> tag.",
    });
  } else if (titleText.length < 15 || titleText.length > 70) {
    seo -= 8;
    checks.push({
      category: "SEO",
      label: "Page <title>",
      status: "warn",
      detail: `${titleText.length} chars — ideal is 30–60 chars.`,
    });
  } else {
    checks.push({
      category: "SEO",
      label: "Page <title>",
      status: "pass",
      detail: `Present (${titleText.length} chars).`,
    });
  }

  const descMatch = html.match(
    /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i,
  );
  const descText = descMatch ? descMatch[1].trim() : "";
  if (!descText) {
    seo -= 20;
    checks.push({
      category: "SEO",
      label: "Meta description",
      status: "fail",
      detail: "Missing meta description tag.",
    });
  } else {
    checks.push({
      category: "SEO",
      label: "Meta description",
      status: "pass",
      detail: `Present (${descText.length} chars).`,
    });
  }

  const h1Count = (html.match(/<h1\b/gi) ?? []).length;
  if (h1Count === 0) {
    seo -= 18;
    checks.push({
      category: "SEO",
      label: "H1 heading",
      status: "fail",
      detail: "No <h1> heading found on the page.",
    });
  } else {
    checks.push({
      category: "SEO",
      label: "H1 heading",
      status: "pass",
      detail: `${h1Count} <h1> tag found.`,
    });
  }

  const hasCanonical = /<link[^>]+rel=["']canonical["']/i.test(html);
  if (!hasCanonical) {
    seo -= 10;
    checks.push({
      category: "SEO",
      label: "Canonical URL",
      status: "warn",
      detail: "No canonical link tag detected.",
    });
  }

  const hasViewport = /<meta[^>]+name=["']viewport["']/i.test(html);
  if (!hasViewport) {
    seo -= 15;
    checks.push({
      category: "SEO",
      label: "Mobile viewport",
      status: "fail",
      detail: "Missing mobile viewport meta tag.",
    });
  }

  // --- Accessibility (lang, alt attributes, landmarks) ---
  let a11y = 100;
  const hasLang = /<html[^>]+lang=["'][a-z]{2}/i.test(html);
  if (!hasLang) {
    a11y -= 18;
    checks.push({
      category: "Accessibility",
      label: "HTML lang attribute",
      status: "warn",
      detail: 'Missing lang="..." on <html>.',
    });
  } else {
    checks.push({
      category: "Accessibility",
      label: "HTML lang attribute",
      status: "pass",
      detail: "Document language declared.",
    });
  }

  const imgTags = html.match(/<img\b[^>]*>/gi) ?? [];
  const imgsWithAlt = imgTags.filter((tag) => /\balt\s*=/i.test(tag)).length;
  if (imgTags.length > 0 && imgsWithAlt < imgTags.length) {
    const missing = imgTags.length - imgsWithAlt;
    a11y -= Math.min(28, missing * 6);
    checks.push({
      category: "Accessibility",
      label: "Image alt text",
      status: "warn",
      detail: `${missing} of ${imgTags.length} images missing alt attribute.`,
    });
  } else if (imgTags.length > 0) {
    checks.push({
      category: "Accessibility",
      label: "Image alt text",
      status: "pass",
      detail: `All ${imgTags.length} images include alt attributes.`,
    });
  }

  const hasMain = /<main\b/i.test(html);
  if (!hasMain) {
    a11y -= 10;
  }

  // --- Best Practices (HTTPS & security headers) ---
  let bp = 100;
  const isHttps = finalUrl.startsWith("https://");
  if (!isHttps) {
    bp -= 35;
    checks.push({
      category: "Best Practices",
      label: "HTTPS encryption",
      status: "fail",
      detail: "Site did not resolve over HTTPS.",
    });
  } else {
    checks.push({
      category: "Best Practices",
      label: "HTTPS encryption",
      status: "pass",
      detail: "Served over HTTPS.",
    });
  }

  const hasHsts = Boolean(res.headers.get("strict-transport-security"));
  const hasNosniff = Boolean(res.headers.get("x-content-type-options"));
  if (!hasHsts) bp -= 8;
  if (!hasNosniff) bp -= 8;
  checks.push({
    category: "Best Practices",
    label: "Security headers",
    status: hasHsts && hasNosniff ? "pass" : "warn",
    detail:
      hasHsts && hasNosniff
        ? "HSTS and X-Content-Type-Options headers present."
        : "Missing HSTS or X-Content-Type-Options security header.",
  });

  const base = {
    url: finalUrl,
    performance: clamp(perf),
    seo: clamp(seo),
    accessibility: clamp(a11y),
    bestPractices: clamp(bp),
  };

  return {
    ...base,
    strategy: "live-html",
    responseTimeMs: ttfbMs,
    checks,
    summary: summarize(base, "live-html"),
  };
}

export async function runWebsiteAudit(rawUrl: string): Promise<AuditScores> {
  let url = rawUrl.trim();
  if (!/^https?:\/\//i.test(url)) url = `https://${url}`;

  const cached = cache.get(url);
  if (cached && Date.now() - cached.at < TTL) return cached.data;

  const apiKey = process.env.PAGESPEED_API_KEY;
  const endpoint =
    `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}` +
    `&category=performance&category=seo&category=accessibility&category=best-practices&strategy=mobile` +
    (apiKey ? `&key=${encodeURIComponent(apiKey)}` : "");

  // 1) Try Google PageSpeed Insights (fast timeout so user never hangs)
  try {
    const res = await fetch(endpoint, { signal: AbortSignal.timeout(8000) });
    if (res.ok) {
      const json = (await res.json()) as {
        lighthouseResult?: { categories?: Record<string, PsiCategory> };
      };
      const cats = json.lighthouseResult?.categories ?? {};
      const perf = Math.round((cats.performance?.score ?? 0) * 100);
      const seo = Math.round((cats.seo?.score ?? 0) * 100);
      if (perf > 0 || seo > 0) {
        const base = {
          url,
          performance: perf || null,
          seo: seo || null,
          accessibility: Math.round((cats.accessibility?.score ?? 0) * 100) || null,
          bestPractices:
            Math.round((cats["best-practices"]?.score ?? 0) * 100) || null,
        };
        const data: AuditScores = {
          ...base,
          strategy: "pagespeed",
          summary: summarize(base, "pagespeed"),
        };
        cache.set(url, { at: Date.now(), data });
        return data;
      }
    }
  } catch {
    // Fall through to live HTTP + HTML technical audit
  }

  // 2) Live HTTP + HTML technical audit (real, fast, no quota limits)
  try {
    const liveData = await runLiveHtmlAudit(url);
    cache.set(url, { at: Date.now(), data: liveData });
    return liveData;
  } catch {
    return {
      url,
      performance: null,
      seo: null,
      accessibility: null,
      bestPractices: null,
      strategy: "fallback",
      summary:
        "We could not connect to that URL right now (it may be offline or blocking automated checks). Share the link on WhatsApp and we will run a manual pass.",
    };
  }
}
