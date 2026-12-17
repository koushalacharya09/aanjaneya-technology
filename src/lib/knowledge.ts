import { caseStudies } from "@/content/proof";
import { homeFaq } from "@/content/home";
import { namedProcess, rateTable, dataHandling } from "@/content/pricing";
import { services, site } from "@/content/site";

export type KnowledgeChunk = {
  id: string;
  text: string;
};

export function buildKnowledgeBase(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [
    {
      id: "company",
      text: `${site.name}. ${site.tagline} ${site.supportingLine} HQ: Jaipur. Phone: ${site.phoneDisplay}. Engagement: fixed scope, dedicated team, retainer. Payment INR or USD.`,
    },
    {
      id: "process",
      text: `${namedProcess.name}: ${namedProcess.steps.map((s) => `${s.title}: ${s.description}`).join(" ")}`,
    },
    {
      id: "pricing",
      text: `${rateTable.currencyNote} Models: ${rateTable.models.map((m) => `${m.name} ${m.inr} / ${m.usd}`).join("; ")}`,
    },
    {
      id: "data",
      text: `${dataHandling.title}. ${dataHandling.items.join(" ")}`,
    },
    {
      id: "guardrails",
      text: "The assistant must not invent prices, discounts, timelines, client logos, certifications, or offices. If unknown, say you do not know and offer WhatsApp handoff.",
    },
  ];

  for (const service of services) {
    chunks.push({
      id: `service-${service.slug}`,
      text: `Service: ${service.name}. ${service.summary} Deliverables: ${service.deliverables.join(", ")}. Path: /services/${service.slug}`,
    });
  }

  for (const study of caseStudies) {
    chunks.push({
      id: `case-${study.slug}`,
      text: `Illustrative pattern (not a published client result): ${study.title}. Problem: ${study.problem} Approach: ${study.approach} Outcome focus: ${study.outcomes.join("; ")}. ${study.note}`,
    });
  }

  for (const faq of homeFaq.items) {
    chunks.push({
      id: `faq-${faq.question.slice(0, 24)}`,
      text: `Q: ${faq.question} A: ${faq.answer}`,
    });
  }

  return chunks;
}

export function retrieveChunks(query: string, limit = 4): KnowledgeChunk[] {
  const tokens = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 2);
  const scored = buildKnowledgeBase().map((chunk) => {
    const hay = chunk.text.toLowerCase();
    let score = 0;
    for (const token of tokens) {
      if (hay.includes(token)) score += 1;
    }
    return { chunk, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.chunk);
}

export function groundedAnswer(query: string): string {
  const chunks = retrieveChunks(query);
  if (chunks.length === 0) {
    return "I don't know from our published materials. Continue on WhatsApp and a person will reply — we aim for under 15 minutes Mon–Sat 10:00–19:00 IST.";
  }
  const body = chunks.map((c) => c.text).join("\n\n");
  return `Based on our site materials:\n\n${body}\n\nI cannot invent prices, timelines, or discounts. For a scoped number, use the cost estimator or WhatsApp.`;
}
