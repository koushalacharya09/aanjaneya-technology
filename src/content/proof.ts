/** Reference system blueprints — no fabricated client metrics or logos. */
export const caseStudies = [
  {
    slug: "export-catalogue-rfq",
    label: "Reference architecture · Textiles & exports",
    title: "Structured export catalogue & WhatsApp RFQ flow",
    problem:
      "International and wholesale buyers browse a static brochure site, then message on WhatsApp without SKU, MOQ, or destination details. Sales teams waste days chasing basic specs.",
    approach:
      "We build a fast searchable product catalogue with spec sheets and a typed RFQ form. Every enquiry arrives on WhatsApp and in your CRM with product code, quantity, and market already filled.",
    stack: ["Next.js", "Typed RFQ Form", "WhatsApp Routing", "Search Console"],
    flow: ["Buyer picks SKUs", "Structured RFQ form", "Instant WhatsApp + CRM brief"],
    outcomes: [
      "Clean enquiries with SKU, quantity, and destination upfront",
      "Faster quoting because sales stops chasing missing specs",
      "Zero lost threads across personal phones",
    ],
    note: "Reference architecture based on how we structure export builds. Named client work is shared only with written permission.",
  },
  {
    slug: "ops-lead-routing",
    label: "Reference architecture · Multi-city services",
    title: "Unified lead capture & city-wise follow-up desk",
    problem:
      "Website forms, ad leads, and WhatsApp chats land in one noisy group. Nobody knows who owns a lead, and warm enquiries go cold during peak seasons.",
    approach:
      "We route every website and ad enquiry through one API, attach the exact landing page and UTM source, assign a city owner automatically, and trigger a structured WhatsApp handoff.",
    stack: ["Forms API", "WhatsApp Desk", "CRM / Sheets Sync", "GA4 Attribution"],
    flow: ["Web / Ad enquiry", "Auto-tag & city routing", "Named owner replies in <15m"],
    outcomes: [
      "Clear ownership on every incoming enquiry",
      "Full source-page context carried into the sales chat",
      "No duplicate follow-ups or dropped leads",
    ],
    note: "Reference architecture showing our standard lead-routing setup.",
  },
  {
    slug: "internal-rag-ops",
    label: "Reference architecture · Internal operations AI",
    title: "Private SOP & rate-card assistant for operations teams",
    problem:
      "Coordinators and new hires repeatedly ask managers about policies, rate cards, and process exceptions. Outdated answers slip into customer replies.",
    approach:
      "We index only approved internal PDFs and sheets, require source citations on every answer, block price or contract invention, and escalate low-confidence queries to a supervisor.",
    stack: ["Private Doc Retrieval", "Role Access", "Eval Test Set", "Human Escalation"],
    flow: ["Staff question", "Approved SOP lookup", "Cited answer or human handoff"],
    outcomes: [
      "Every response cites the exact internal policy document",
      "Uncertain queries escalate cleanly to a manager",
      "Tested internally on real edge cases before wider rollout",
    ],
    note: "Reference architecture for an internal pilot. We never deploy unguarded public chatbots.",
  },
] as const;

export const buyerModes = [
  {
    id: "india-sme",
    title: "Founder & owner-led Indian businesses",
    description:
      "High-converting websites, local & national SEO, WhatsApp enquiry routing, and practical automation without corporate red tape.",
    href: "/contact?buyer=india-sme",
    waIntent: "India SME consultation",
  },
  {
    id: "india-enterprise",
    title: "Mid-market & multi-location teams",
    description:
      "Custom web portals, data dashboards, vendor onboarding readiness, weekly staging demos, and one accountable delivery lead.",
    href: "/get-a-quote?buyer=india-enterprise",
    waIntent: "India enterprise proposal",
  },
  {
    id: "global",
    title: "International & white-label partners",
    description:
      "Senior Jaipur engineering with scheduled UK/EU/US/UAE overlap, NDA & IP assignment, and clean USD or INR milestone billing.",
    href: "/offshore-development",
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
    body: "DNS, analytics, and repositories live in your organisation. We never hold the only copy.",
  },
  {
    title: "Least-privilege access",
    body: "Production access is limited, revocable, and logged. We do not copy production PII into personal tools.",
  },
  {
    title: "Written decisions",
    body: "Weekly review notes record what shipped, what changed, and what is waiting on approval.",
  },
  {
    title: "Fast human WhatsApp desk",
    body: "Mon–Sat, 10:00–19:00 IST, a real person aims to reply to website WhatsApp briefs within 15 minutes.",
  },
] as const;
