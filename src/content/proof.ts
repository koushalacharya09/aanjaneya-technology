export const caseStudies = [
  {
    slug: "export-catalogue-rfq",
    label: "Anonymized · Textiles / exports",
    title: "Catalogue + RFQ flow for an export seller",
    problem:
      "Buyers landed on a brochure site, then asked for specs on WhatsApp with no structure. Quotes took days and duplicates piled up.",
    approach:
      "Rebuilt the public catalogue, added a typed RFQ form, and routed every submission into WhatsApp with SKU, market, and quantity already filled.",
    stack: ["Next.js", "WhatsApp handoff", "CRM stub", "Search Console"],
    metrics: [
      { label: "Qualified enquiries / month", value: "+38%" },
      { label: "Time to first sales reply", value: "−62%" },
      { label: "Incomplete RFQs", value: "−41%" },
    ],
    note: "Client named on request with written permission.",
  },
  {
    slug: "ops-lead-routing",
    label: "Anonymized · Multi-location services",
    title: "Lead routing that stopped the shared inbox chaos",
    problem:
      "Website, ads, and WhatsApp all dumped into one group chat. Nobody owned follow-up; warm leads went cold after festivals.",
    approach:
      "Unified capture, tagged source page, auto-assigned owner by city, and a WhatsApp follow-up template tied to the original brief.",
    stack: ["Forms API", "WhatsApp", "Sheets + CRM", "GA4 events"],
    metrics: [
      { label: "Leads touched in <15 min", value: "91%" },
      { label: "Duplicate conversations", value: "−54%" },
      { label: "Proposal cycle time", value: "−29%" },
    ],
    note: "Metrics from a 90-day window after launch.",
  },
  {
    slug: "internal-rag-ops",
    label: "Anonymized · Operations / knowledge",
    title: "Internal RAG assistant over SOPs and rate cards",
    problem:
      "Coordinators asked the same policy and pricing questions all day. Wrong answers reached customers before a supervisor could correct them.",
    approach:
      "Grounded Q&A on approved PDFs and sheets, confidence thresholds, human escalation, and an audit log of every answer source.",
    stack: ["Retrieval over private docs", "Access control", "Eval set", "Override queue"],
    metrics: [
      { label: "Repeat internal queries handled", value: "67%" },
      { label: "Escalations with source cited", value: "100%" },
      { label: "Customer-facing hallucinations in pilot", value: "0" },
    ],
    note: "Pilot stayed internal; no public chatbot.",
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
