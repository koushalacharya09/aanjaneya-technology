import { priorityIndustries, services, site } from "@/content/site";
import { insights } from "@/content/insights/articles";
import { buyerModes, caseStudies } from "@/content/proof";
import {
  dataHandling,
  namedProcess,
  rateTable,
  toolsWeUse,
} from "@/content/pricing";

export const homeHero = {
  eyebrow: "Websites · Software · AI · Data — from Jaipur",
  headline: "Engineering digital growth for ambitious businesses.",
  sub: site.supportingLine,
  primaryCta: { label: "Get a free AI website audit", href: "/audit" },
  secondaryCta: { label: "Chat on WhatsApp", href: "whatsapp" as const },
  tertiaryCta: site.proposalCta,
} as const;

export const homeTools = {
  eyebrow: "Tools we work with",
  items: toolsWeUse,
} as const;

export const homeServices = {
  eyebrow: "Capabilities",
  title: "Six capabilities. One engagement lead.",
  items: services,
} as const;

export const homeAiTools = {
  eyebrow: "AI tools",
  title: "Audit. Estimate. Ask — without invented quotes.",
  items: [
    {
      title: "Free AI website audit",
      description: "PageSpeed scores for performance, SEO and accessibility.",
      href: "/audit",
    },
    {
      title: "Cost estimator",
      description: "Indicative INR/USD ranges from a published rate table.",
      href: "/estimate",
    },
    {
      title: "Grounded assistant",
      description:
        "Site Q&A from published materials only. Opens the chat widget — sales stays on WhatsApp with a person.",
      href: "#assistant-open",
    },
  ],
} as const;

export const homeProcess = {
  eyebrow: namedProcess.name,
  title: "Discover → Design → Build → Grow",
  steps: namedProcess.steps,
} as const;

export const homeProof = {
  eyebrow: "Work",
  title: "Problem → Solution → Outcome",
  items: caseStudies,
} as const;

export const homeBuyers = {
  eyebrow: "Buyer paths",
  title: "India SME · Enterprise · Global",
  items: buyerModes,
} as const;

export const homeIndustries = {
  eyebrow: "Industries",
  title: "Where we go deep first",
  items: priorityIndustries.slice(0, 5),
} as const;

export const homeEngagement = {
  eyebrow: "Engagement models",
  title: "Starting from published ranges",
  note: rateTable.currencyNote,
  models: rateTable.models,
} as const;

export const homeData = dataHandling;

export const homeInsights = {
  eyebrow: "Insights",
  title: "Guides buyers actually search",
  items: insights.slice(0, 3),
} as const;

export const homeFaq = {
  eyebrow: "FAQ",
  title: "Before you book",
  items: [
    {
      question: "Where is the team based?",
      answer:
        "Jaipur is headquarters. We deliver across India and to UK, EU, US and Middle East buyers with a scheduled overlap.",
    },
    {
      question: "AI assistant or a real person?",
      answer:
        "The on-site AI answers basic questions from published materials only. Sales, scoping, and WhatsApp follow-up are handled by a real person — not a bot. Mon–Sat 10:00–19:00 IST we aim to reply within 15 minutes.",
    },
    {
      question: "Are the prices on the site final quotes?",
      answer:
        "No. They are indicative starting bands from our rate table (USD approx at ₹83 = $1). A proposal follows a written scope.",
    },
    {
      question: "Do you show client logos?",
      answer:
        "Only with written permission. Until then we publish illustrative engagement patterns — not claimed client results.",
    },
    {
      question: "Will the AI assistant invent a price?",
      answer:
        "No. It answers from published materials only and hands off to WhatsApp for a scoped number from a person.",
    },
  ],
} as const;

export const homeContact = {
  eyebrow: "Start",
  title: "Get a free AI website audit — or continue on WhatsApp.",
  description:
    "Form submissions save a WhatsApp brief for the fastest follow-up. Opt in if you want updates on WhatsApp.",
} as const;
