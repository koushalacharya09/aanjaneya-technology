import Link from "next/link";

import { WhatsAppCta } from "@/components/conversion/whatsapp-cta";
import { NetworkLinks } from "@/components/sections/network-links";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { keywordMap } from "@/content/seo/keyword-map";
import { site } from "@/content/site";
import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, JsonLd } from "@/lib/schema";

export const metadata = createMetadata({
  title: keywordMap.compare.title,
  description: keywordMap.compare.description,
  path: "/compare",
});

const rows = [
  {
    option: "Freelancer",
    fit: "Tiny, well-specified changes",
    risk: "Bus factor, weak handoff, no SLA",
    choose: "When the work is a weekend and you can review it yourself",
  },
  {
    option: "Local agency (template-first)",
    fit: "Brochure sites with light edits",
    risk: "Thin SEO pages, slow WhatsApp, unclear ownership",
    choose: "When design polish matters more than systems",
  },
  {
    option: "Aanjaneya Technology",
    fit: "Web + software + AI/data with WhatsApp conversion and written scope",
    risk: "We decline work without an edge or an approver",
    choose: "When you want a named team, IST delivery, and proof without fake logos",
  },
  {
    option: "Large MNC / Big-4",
    fit: "Multi-year programmes, procurement-heavy enterprises",
    risk: "Slow sales cycle, soft CTAs, expensive for mid-market scope",
    choose: "When the RFP requires a global brand on the shortlist",
  },
] as const;

const faqs = [
  {
    question: "Are you cheaper than an MNC?",
    answer:
      "Often, for a bounded release. We do not undercut a junior bench by hiding seniority. Compare scope and who reviews the work.",
  },
  {
    question: "Why not just hire freelancers?",
    answer:
      "You can, for isolated tasks. We win when WhatsApp, CRM, AI, and the public site must stay coherent under one engagement lead.",
  },
  {
    question: "Do you replace our internal IT?",
    answer:
      "No. We take outcomes IT does not want on the product roadmap this quarter.",
  },
] as const;

export default function ComparePage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Compare", path: "/compare" },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <section className="section-ink section-y">
        <Container>
          <p className="eyebrow text-saffron">Compare</p>
          <h1 className="mt-4 max-w-4xl text-display text-white">
            Freelancer vs agency vs Aanjaneya vs MNC.
          </h1>
          <p className="mt-6 max-w-2xl text-body-lg text-white/70">
            Use this when a stakeholder asks why not the cheapest quote or the biggest logo.
          </p>
        </Container>
      </section>
      <section className="section-paper section-y">
        <Container className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-3 pr-4 font-semibold text-ink">Option</th>
                <th className="py-3 pr-4 font-semibold text-ink">Best fit</th>
                <th className="py-3 pr-4 font-semibold text-ink">Main risk</th>
                <th className="py-3 font-semibold text-ink">Choose when</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.option} className="border-b border-border align-top">
                  <td className="py-4 pr-4 font-semibold text-ink">{row.option}</td>
                  <td className="py-4 pr-4 text-muted">{row.fit}</td>
                  <td className="py-4 pr-4 text-muted">{row.risk}</td>
                  <td className="py-4 text-muted">{row.choose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Container>
        <Container className="mt-12 max-w-3xl">
          <h2 className="text-h2 text-ink">Questions buyers ask</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {faqs.map((faq) => (
              <details key={faq.question} className="py-1">
                <summary className="cursor-pointer list-none py-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {faq.question}
                </summary>
                <p className="pb-4 text-sm text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href={site.proposalCta.href}>{site.proposalCta.label}</Link>
            </Button>
            <WhatsAppCta intent="Compare page — help me choose" />
          </div>
        </Container>
      </section>
      <NetworkLinks />
    </>
  );
}
