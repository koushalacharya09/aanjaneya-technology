import { priorityIndustries, services, site, techStackGroups } from "@/content/site";
import { insights } from "@/content/insights/articles";

export const homeHero = {
  eyebrow: site.tagline,
  headline: "Engineering digital growth for ambitious businesses.",
  sub: site.supportingLine,
  primaryCta: site.primaryCta,
  secondaryCta: site.proposalCta,
} as const;

export const homeServices = {
  eyebrow: "Capabilities",
  title: "Six capabilities. One engagement lead.",
  items: services,
} as const;

export const homeIndustries = {
  eyebrow: "Industries",
  title: "Where the work repeats, we go deeper.",
  items: priorityIndustries.slice(0, 6),
} as const;

export const homeDelivery = {
  eyebrow: "Global delivery",
  title: "Three ways to engage. One clock you can plan against.",
  models: [
    {
      title: "Fixed scope",
      description: "A bounded release, a date, and a price. Changes are written and priced.",
    },
    {
      title: "Dedicated team",
      description: "A named pod and a backlog you reorder. You supply a product owner.",
    },
    {
      title: "Retainer",
      description: "Monthly capacity for a live site or system, with a named owner.",
    },
  ],
  timezones:
    "IST is the working day. UK and EU overlap our afternoon. US East overlaps a scheduled evening review. Middle East hours sit inside the IST day.",
} as const;

export const homeProcess = {
  eyebrow: "How we work",
  title: "Discover. Plan. Build. Launch. Grow.",
  steps: [
    { number: "01", title: "Discover", description: "The problem, the user, and whether we should take it." },
    { number: "02", title: "Plan", description: "Scope, non-goals, timeline, and price in one document." },
    { number: "03", title: "Build", description: "Staging URL, weekly note, one approver." },
    { number: "04", title: "Launch", description: "Production, access in your name, a short hypercare window." },
    { number: "05", title: "Grow", description: "Measure enquiries or the workflow. Change what the numbers support." },
  ],
} as const;

export const homeStack = {
  eyebrow: "Technology",
  title: "A stack we can operate.",
  groups: techStackGroups,
} as const;

export const homeInsights = {
  eyebrow: "Insights",
  title: "Notes for buyers who want a number and a boundary.",
  items: insights.slice(0, 3),
} as const;

export const homeFaq = {
  eyebrow: "FAQ",
  title: "Before you book.",
  items: [
    {
      question: "Where is the team based?",
      answer:
        "Jaipur is the headquarters. We deliver remotely across India and to clients in the UK, EU, US and Middle East, with a scheduled timezone overlap.",
    },
    {
      question: "What does a website cost?",
      answer:
        "A focused marketing site is often in the ₹1.5–6 lakh band when scope and content are clear. Software is priced per module. We confirm the band before a proposal.",
    },
    {
      question: "Who owns the work?",
      answer:
        "You do, on the terms in the statement of work, after the related invoices are paid. Third-party licences stay under their own terms.",
    },
    {
      question: "Do you publish client logos?",
      answer:
        "Only with permission, and only when we can discuss the work. Until then, this site does not show logos, testimonials or performance claims.",
    },
    {
      question: "How do we start?",
      answer:
        "Book a consultation, or request a proposal if you already know the outcome and the date.",
    },
  ],
} as const;

export const homeContact = {
  eyebrow: "Consultation",
  title: "Book a consultation.",
  description:
    "Tell us the outcome and the date you care about. We reply with questions or a refusal—not a generic deck.",
} as const;
