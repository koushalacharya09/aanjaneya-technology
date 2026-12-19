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
  eyebrow: "Jaipur HQ · Delivering across India & worldwide",
  headline: "Websites, software & AI built to win real business.",
  sub: "A senior Jaipur engineering team partnering with Indian companies and global buyers to ship fast websites, custom software, SEO, and practical automation.",
  primaryCta: { label: "Get a free AI website audit", href: "/audit" },
  secondaryCta: { label: "Chat on WhatsApp", href: "whatsapp" as const },
  tertiaryCta: site.proposalCta,
  highlights: [
    "Jaipur HQ · Serving NCR, Bengaluru, Mumbai, Pune & global clients",
    "15-min WhatsApp reply target (Mon–Sat, 10am–7pm IST)",
    "Published starting ranges in INR & USD",
  ],
} as const;

export const homeTools = {
  eyebrow: "Core engineering stack",
  items: toolsWeUse,
} as const;

export const homeServices = {
  eyebrow: "Capabilities",
  title: "Six practices. One senior engagement lead.",
  sub: "No handoffs between disconnected agencies. Strategy, design, code, SEO, and automation move under one roof.",
  items: services,
} as const;

export const homeAiTools = {
  eyebrow: "Try before you talk",
  title: "Real tools you can run in 30 seconds.",
  sub: "Skip the sales deck. Check your live website scores, estimate an indicative budget range, or ask our grounded site assistant.",
  items: [
    {
      title: "Live Website Audit",
      description:
        "Enter any URL to pull real Google PageSpeed scores for performance, SEO, and accessibility.",
      href: "/audit",
      cta: "Run audit",
    },
    {
      title: "Project Cost Estimator",
      description:
        "Describe what you need and see an indicative INR & USD range directly from our published rate table.",
      href: "/estimate",
      cta: "Estimate budget",
    },
    {
      title: "Site Q&A Assistant",
      description:
        "Ask basic questions about our services, process, and terms. Sales and scoping always stay with a real person on WhatsApp.",
      href: "#assistant-open",
      cta: "Open assistant",
    },
  ],
} as const;

export const homeProcess = {
  eyebrow: namedProcess.name,
  title: "Discover, Design, Build, Grow.",
  sub: "Clear milestones, a live staging URL from week one, and written Friday updates so nothing drifts.",
  steps: namedProcess.steps,
} as const;

export const homeProof = {
  eyebrow: "System Blueprints",
  title: "How we architect business outcomes.",
  sub: "Three real workflow patterns we build for exporters, multi-city teams, and operations leaders.",
  items: caseStudies,
} as const;

export const homeCorridor = {
  eyebrow: "Jaipur roots, national & global reach",
  title: "Built in Jaipur. Trusted beyond borders.",
  sub: "Work with a focused headquarters team in Rajasthan that overlaps your working day across India, Europe, the Middle East, and the US East Coast.",
  hubs: [
    { label: "Headquarters", cities: "Jaipur, Rajasthan", href: "/jaipur" },
    {
      label: "Indian Metros",
      cities: "Delhi NCR · Bengaluru · Mumbai · Pune · Hyderabad · Chennai · Ahmedabad",
      href: "/locations",
    },
    {
      label: "International",
      cities: "UK · EU · US · UAE · Australia",
      href: "/offshore-development",
    },
  ],
} as const;

export const homeBuyers = {
  eyebrow: "Who we work with",
  title: "Structured for how you buy.",
  items: buyerModes,
} as const;

export const homeIndustries = {
  eyebrow: "Deep sector focus",
  title: "Industries we know inside out.",
  items: priorityIndustries.slice(0, 5),
} as const;

export const homeEngagement = {
  eyebrow: "Transparent commercials",
  title: "Published starting ranges.",
  note: rateTable.currencyNote,
  models: rateTable.models,
} as const;

export const homeData = dataHandling;

export const homeInsights = {
  eyebrow: "Practical guides",
  title: "Honest writing for technology buyers.",
  items: insights.slice(0, 4),
} as const;

export const homeFaq = {
  eyebrow: "Common questions",
  title: "Straight answers before we speak.",
  items: [
    {
      question: "Where is Aanjaneya Technology based?",
      answer:
        "Our headquarters is in Jaipur, Rajasthan. We work with local Jaipur businesses as well as companies in Delhi NCR, Bengaluru, Mumbai, Pune, and overseas clients across the UK, EU, US, and Middle East.",
    },
    {
      question: "Will I speak to an AI bot or a real person?",
      answer:
        "Our on-site AI handles quick questions from published pages. Every sales conversation, WhatsApp enquiry, and project scoping call is handled directly by a real person on our team (15-minute reply target during Mon–Sat, 10:00–19:00 IST).",
    },
    {
      question: "Are the prices listed here final quotes?",
      answer:
        "No. They are indicative starting bands from our rate table (with USD approximated at ₹83 = $1) so you can check budget fit early. A firm quote follows a short written scope.",
    },
    {
      question: "Why don't you display a wall of client logos?",
      answer:
        "Many clients work with us under NDA or white-label terms. We publish client names and specific metrics only when we hold explicit written permission.",
    },
    {
      question: "Can we start with a small first phase before a full build?",
      answer:
        "Yes. Most clients start with a focused website release, a single WhatsApp/CRM automation slice, or a paid discovery sprint so you can judge code quality and communication before expanding.",
    },
  ],
} as const;

export const homeContact = {
  eyebrow: "Start a conversation",
  title: "Tell us what you are building.",
  description:
    "Send a short brief below or message our Jaipur desk directly on WhatsApp. You will hear back from a real person, not an auto-responder.",
} as const;
