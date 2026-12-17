/** Illustrative engagement patterns only — no invented % results. */
export const caseStudies = [
  {
    slug: "export-catalogue-rfq",
    label: "Illustrative pattern · Textiles / exports",
    title: "Catalogue + RFQ flow for an export seller",
    problem:
      "Buyers landed on a brochure site, then asked for specs on WhatsApp with no structure. Quotes took days and duplicates piled up.",
    approach:
      "Rebuild the public catalogue, add a typed RFQ form, and route every submission into WhatsApp with SKU, market, and quantity already filled.",
    stack: ["Next.js", "WhatsApp handoff", "CRM stub", "Search Console"],
    outcomes: [
      "Structured RFQ instead of scattered chat threads",
      "SKU, market, and quantity captured before sales replies",
      "One path a sales owner can follow up",
    ],
    note: "Illustrative pattern — not a published client result or guaranteed outcome. Named case studies appear only with written permission.",
  },
  {
    slug: "ops-lead-routing",
    label: "Illustrative pattern · Multi-location services",
    title: "Lead routing that stops shared-inbox chaos",
    problem:
      "Website, ads, and WhatsApp all dump into one group chat. Nobody owns follow-up; warm leads go cold after festivals.",
    approach:
      "Unify capture, tag the source page, auto-assign an owner by city, and send a WhatsApp follow-up tied to the original brief.",
    stack: ["Forms API", "WhatsApp", "Sheets + CRM", "GA4 events"],
    outcomes: [
      "Every lead has a named owner",
      "Source page travels with the handoff",
      "Fewer duplicate conversations in one group",
    ],
    note: "Illustrative pattern — not a published client result or guaranteed outcome.",
  },
  {
    slug: "internal-rag-ops",
    label: "Illustrative pattern · Operations / knowledge",
    title: "Internal RAG assistant over SOPs and rate cards",
    problem:
      "Coordinators ask the same policy and pricing questions all day. Wrong answers can reach customers before a supervisor corrects them.",
    approach:
      "Ground Q&A on approved PDFs and sheets, set confidence thresholds, escalate to humans, and keep an audit log of every answer source.",
    stack: ["Retrieval over private docs", "Access control", "Eval set", "Override queue"],
    outcomes: [
      "Answers cite approved sources",
      "Uncertain queries escalate to staff",
      "Stays internal until evals pass",
    ],
    note: "Illustrative pattern for an internal pilot — not a public chatbot claim.",
  },
] as const;

export const buyerModes = [
  {
    id: "india-sme",
    title: "India SME / owner-led",
    description:
      "Website, enquiry systems, WhatsApp handoff, and practical automation without enterprise ceremony.",
    href: "/contact?buyer=india-sme",
    waIntent: "India SME consultation",
  },
  {
    id: "india-enterprise",
    title: "India enterprise / multi-stakeholder",
    description:
      "Scoped builds, security questionnaire readiness, staging reviews, and a named engagement lead.",
    href: "/get-a-quote?buyer=india-enterprise",
    waIntent: "India enterprise proposal",
  },
  {
    id: "global",
    title: "Global / offshore buyer",
    description:
      "IST delivery, timezone overlap, NDA/IP terms, and USD or INR milestones from Jaipur.",
    href: "/global-delivery",
    waIntent: "Global delivery consultation",
  },
] as const;

export const trustCommitments = [
  {
    title: "NDA before sensitive data",
    body: "Customer lists, pricing, and unreleased designs stay under NDA before we see them.",
  },
  {
    title: "IP on payment",
    body: "Code, design, and copy created for the engagement assign to you as the statement of work states.",
  },
  {
    title: "Accounts in your name",
    body: "DNS, analytics, and repositories can live in your organisation. We do not hold the only copy.",
  },
  {
    title: "Least-privilege access",
    body: "Production access is limited, revocable, and logged. We do not copy production PII into personal tools.",
  },
  {
    title: "Written decisions",
    body: "Weekly review notes: decided, changed, blocked. Chat is not the contract.",
  },
  {
    title: "WhatsApp response target",
    body: "Mon–Sat 10:00–19:00 IST we aim to reply to website WhatsApp briefs within 15 minutes.",
  },
] as const;
