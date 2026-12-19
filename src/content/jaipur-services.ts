import type { jaipurServiceSlugs } from "@/content/pricing";

export type JaipurServiceSlug = (typeof jaipurServiceSlugs)[number];

export type JaipurServiceContent = {
  slug: JaipurServiceSlug;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  heroSub: string;
  localContext: string[];
  typicalScopes: { title: string; band: string; detail: string }[];
  sectors: string[];
  faqs: { question: string; answer: string }[];
};

export const jaipurServices: Record<JaipurServiceSlug, JaipurServiceContent> = {
  "website-software-development": {
    slug: "website-software-development",
    metaTitle: "Website & Software Development Company in Jaipur | Aanjaneya Technology",
    metaDescription:
      "Custom websites, export catalogues, ecommerce stores, and business software engineered in Jaipur. Published starting ranges, weekly staging builds, and direct WhatsApp support.",
    eyebrow: "Jaipur · Engineering",
    h1: "Website & software development in Jaipur built for buyers who compare.",
    heroSub:
      "Fast Next.js marketing websites, wholesale & export RFQ catalogues, and custom portals engineered from our Jaipur headquarters for local and global growth.",
    localContext: [
      "Most Jaipur business websites lose enquiries in the first five seconds. A showroom in Johari Bazaar, an export house in Sitapura, or a school in Vaishali Nagar cannot afford a slow template that breaks on mobile data or hides the WhatsApp button behind three menus.",
      "We engineer websites and internal software around how your customers actually enquire. For jewellery and textile exporters, that means structured product families, spec sheets, MOQ clarity, and WhatsApp RFQ routing. For manufacturers in VKI and Sitapura, it means capability pages a purchase manager in Delhi or Dubai can forward internally.",
      "Every engagement ships to a private staging link so your team reviews real pages weekly—never static mockups that look different after launch. Code, domains, and hosting stay in accounts you control.",
    ],
    typicalScopes: [
      {
        title: "Focused Business Website",
        band: "Starting from ₹80k – ₹2.5L",
        detail: "Fast mobile-first site (up to 8 pages), clean copy structure, technical SEO basics, and WhatsApp lead routing.",
      },
      {
        title: "Growth Site + CMS + SEO Architecture",
        band: "Starting from ₹1.5L – ₹6L",
        detail: "Editable CMS, industry/product pages, schema markup, GA4 event tracking, and conversion-tested enquiry flows.",
      },
      {
        title: "Export Catalogue / Ecommerce / Custom Portal",
        band: "Starting from ₹3L+",
        detail: "Typed RFQ catalogues, online checkout, dealer portals, or admission and operational workflows.",
      },
    ],
    sectors: [
      "Gems & Jewellery (Johari Bazaar / Sitapura SEZ)",
      "Textiles, Block Prints & Handicraft Exports (Sanganer / Bagru)",
      "Manufacturing & Industrial Plants (VKI / Sitapura)",
      "Schools, Colleges & Coaching Institutes",
      "Hospitals, Clinics & Hospitality",
    ],
    faqs: [
      {
        question: "How long does a custom website take in Jaipur?",
        answer:
          "A focused business website typically takes 3 to 5 weeks once content and approvals are ready. Larger CMS sites, catalogues, or custom portals run 6 to 12+ weeks in weekly reviewable slices.",
      },
      {
        question: "Can we meet in person in Jaipur before starting?",
        answer:
          "Yes. We meet in Jaipur for discovery workshops, showroom walkthroughs, or factory process reviews whenever it helps clarify scope. Weekly build reviews run cleanly over video + staging links.",
      },
      {
        question: "Will I own my domain, hosting, and source code?",
        answer:
          "Yes. Domains, analytics, and code repositories stay in your organisation's accounts and transfer under the statement of work upon payment.",
      },
    ],
  },
  "digital-marketing-seo": {
    slug: "digital-marketing-seo",
    metaTitle: "SEO & Digital Marketing Company in Jaipur | Aanjaneya Technology",
    metaDescription:
      "Technical SEO, Jaipur local search, content architecture, and conversion tracking built by engineers. No doorway spam—real rankings and measured enquiries.",
    eyebrow: "Jaipur · Search & Growth",
    h1: "SEO & digital marketing in Jaipur rooted in technical engineering.",
    heroSub:
      "Clean site architecture, Jaipur Google Business Profile discipline, commercial buyer guides, and tracked enquiries across Google Search and AI discovery.",
    localContext: [
      "Search in Jaipur splits into two distinct opportunities: local high-intent queries ('hospital in Jaipur', 'website company in Jaipur', 'best coaching near me') and national or international category searches ('handicraft exporter India', 'gemstone manufacturer Jaipur'). One generic homepage cannot win both.",
      "Many agencies promise quick rankings using thin city-name doorway pages or low-quality backlinks that get wiped out in core updates. Because our SEO team works directly alongside our engineers, we fix Core Web Vitals, crawl depth, internal linking, structured schema, and conversion paths at the code level.",
      "We report on qualified form fills, WhatsApp conversations, and commercial keyword movement—never vanity impressions divorced from business revenue.",
    ],
    typicalScopes: [
      {
        title: "Technical SEO & Site Cleanup Sprint",
        band: "Starting from ₹60k – ₹1.5L",
        detail: "Crawl audit, Core Web Vitals fixes, canonical/redirect cleanup, schema markup, and Google Search Console setup.",
      },
      {
        title: "Monthly Jaipur + National SEO Retainer",
        band: "Starting from ₹40k – ₹1.5L / month",
        detail: "Ongoing commercial landing pages, buyer cost guides, local GBP optimisation, and monthly conversion reporting.",
      },
    ],
    sectors: [
      "Local Jaipur Clinics, Hospitals & Diagnostics",
      "Hotels, Heritage Properties & Travel Operators",
      "Real Estate Developers & Commercial Projects",
      "Exporters targeting US, UK, EU & UAE buyers",
    ],
    faqs: [
      {
        question: "How long does it take to rank in Jaipur search results?",
        answer:
          "Branded search and Google Business Profile improvements move within weeks. Competitive Jaipur commercial keywords typically take 3 to 6 months of consistent technical work, content, and genuine reviews.",
      },
      {
        question: "Do you create separate spam pages for every Jaipur colony?",
        answer:
          "No. Google treats near-duplicate neighbourhood doorway pages as spam. We build one authoritative Jaipur hub plus genuinely useful service and industry pages.",
      },
      {
        question: "Do you guarantee #1 rankings?",
        answer:
          "No honest SEO partner guarantees a #1 spot. We guarantee clean technical execution, transparent deliverables, and clear tracking of enquiries generated from search.",
      },
    ],
  },
  "ai-automation": {
    slug: "ai-automation",
    metaTitle: "AI & WhatsApp Automation Company in Jaipur | Aanjaneya Technology",
    metaDescription:
      "Practical AI assistants, WhatsApp lead routing, and workflow automation for Jaipur SMEs and mid-market teams. Guardrails, human handoff, and zero hype.",
    eyebrow: "Jaipur · AI & Automation",
    h1: "Practical AI & WhatsApp automation for Jaipur businesses.",
    heroSub:
      "Cut repetitive manual follow-ups, route website and ad leads cleanly to sales owners, and deploy private SOP assistants with strict guardrails.",
    localContext: [
      "In Jaipur businesses—from jewellery showrooms to export houses and coaching centres—most enquiries happen on WhatsApp, yet follow-up still lives on personal phones and scattered spreadsheets. Leads go cold simply because nobody replied in the first fifteen minutes.",
      "We build boring, dependable automation that saves real staff hours: instant lead routing from your website and ads into a structured CRM/sheet, compliant WhatsApp opt-in notifications, automated quote reminders, and internal Q&A tools over your approved rate cards and SOPs.",
      "We never put an unguarded chatbot in front of your customers to invent prices or commitments. Every AI workflow includes source citations, audit logs, and one-click escalation to a real team member.",
    ],
    typicalScopes: [
      {
        title: "WhatsApp + CRM Lead Routing Slice",
        band: "Starting from ₹1.2L – ₹5L",
        detail: "Unified website/ad capture, source attribution, owner assignment, and compliant WhatsApp handoff templates.",
      },
      {
        title: "Private Internal Knowledge / SOP Assistant",
        band: "Starting from ₹2.5L – ₹9L",
        detail: "Grounded Q&A over approved internal PDFs and sheets with role permissions, eval test suite, and supervisor escalation.",
      },
    ],
    sectors: [
      "High-volume Coaching & College Admission Desks",
      "Export Houses & Wholesale RFQ Teams",
      "Multi-branch Clinics, Retail & Real Estate Sales",
      "Operations & Back-office Coordination Teams",
    ],
    faqs: [
      {
        question: "Is WhatsApp automation compliant with Meta and India's DPDP rules?",
        answer:
          "Yes. We build explicit unticked opt-in checkboxes, log consent timestamps, support instant STOP opt-outs, and use approved WhatsApp Business API templates—never grey-market bulk scrapers.",
      },
      {
        question: "Will an AI bot talk to my high-value clients?",
        answer:
          "Only if you want basic FAQ triage. For sales, pricing, and relationship calls, we route directly to your human team with the client's brief already structured.",
      },
      {
        question: "Do we need an expensive AI server to start?",
        answer:
          "No. Most Jaipur SMEs start by connecting their existing website forms, Google Sheets or CRM, and WhatsApp Business API on lean cloud infrastructure.",
      },
    ],
  },
  "data-science-analytics": {
    slug: "data-science-analytics",
    metaTitle: "Data Analytics & BI Company in Jaipur | Aanjaneya Technology",
    metaDescription:
      "Clean data pipelines, Power BI & web dashboards, and decision analytics built in Jaipur. Turn scattered sheets and ERP exports into clear leadership numbers.",
    eyebrow: "Jaipur · Data & BI",
    h1: "Data pipelines & leadership dashboards built in Jaipur.",
    heroSub:
      "Replace Monday-morning spreadsheet stitching with automated pipelines, trustworthy revenue & marketing dashboards, and operational reporting.",
    localContext: [
      "Growing Jaipur manufacturers, multi-outlet retailers, and export groups rarely lack data—they lack one number everyone agrees on. Accounts has one sheet, sales has another, and marketing agencies send PDFs that never match bank receipts.",
      "We clean the plumbing first: automated ingestion from your ERP, accounting exports, CRM, website analytics, and ad platforms into a single structured database, followed by crisp Power BI or custom web dashboards your leadership can open on a phone.",
      "Every metric is documented in plain English so nobody argues about how conversion rate, margin, or lead cost was calculated.",
    ],
    typicalScopes: [
      {
        title: "GA4 + Attribution & Lead Funnel Setup",
        band: "Starting from ₹80k – ₹2L",
        detail: "Server-clean conversion events, WhatsApp & form tracking, and executive marketing ROI views.",
      },
      {
        title: "Automated Data Pipeline + Executive BI Dashboard",
        band: "Starting from ₹2L – ₹8L",
        detail: "Scheduled sync from sheets/CRM/ERP into PostgreSQL with Power BI or custom leadership dashboards.",
      },
    ],
    sectors: [
      "Manufacturing & Supply Chain Operations",
      "Multi-outlet Retail & D2C Ecommerce",
      "Export & Wholesale Distribution Groups",
      "Education Networks & Healthcare Groups",
    ],
    faqs: [
      {
        question: "Our data is currently messy Excel and Tally exports. Can you still help?",
        answer:
          "Yes—that is where most projects start. We design a clean staging layer that validates and normalises your existing exports before building charts on top.",
      },
      {
        question: "Do you build in Power BI or custom web dashboards?",
        answer:
          "Both. If your team already uses Microsoft 365, Power BI is fast and cost-effective. If external dealers, clients, or mobile staff need logins, a custom Next.js + Postgres dashboard is cleaner.",
      },
      {
        question: "Who owns the database and dashboards?",
        answer:
          "Your organisation owns the database, pipeline code, and BI workspace outright.",
      },
    ],
  },
  "digital-transformation": {
    slug: "digital-transformation",
    metaTitle: "Digital Transformation Partner in Jaipur | Aanjaneya Technology",
    metaDescription:
      "Phased operational modernisation for established Jaipur businesses: replace manual sheets, unify customer portals, and ship software your team actually adopts.",
    eyebrow: "Jaipur · Modernisation",
    h1: "Digital transformation in Jaipur without disruption or shelf-ware.",
    heroSub:
      "Step-by-step modernisation for established Rajasthan businesses ready to move off fragmented spreadsheets, legacy sites, and manual coordination.",
    localContext: [
      "Second-generation Jaipur businesses—jewellery houses, textile exporters, industrial plants, schools, and healthcare groups—know their operations need modern systems, but have been burned by bloated ERP promises that staff refused to use.",
      "Our approach is phased and grounded in shop-floor reality. We map the one workflow leaking the most time or revenue today, ship a clean first release in weeks, train the team who actually clicks the buttons, and only then scope phase two.",
      "You get senior engineering discipline from a Jaipur partner who understands family-owned governance as comfortably as enterprise procurement.",
    ],
    typicalScopes: [
      {
        title: "2-Week Paid Discovery & Systems Roadmap",
        band: "Starting from ₹1L – ₹2.5L",
        detail: "Workflow audit, architecture blueprint, build-vs-buy recommendations, and phased budget plan you own.",
      },
      {
        title: "Phased Modernisation Pod",
        band: "Starting from ₹2.5L / month",
        detail: "Dedicated Jaipur engineering pod delivering public web presence, internal portals, and integrations slice by slice.",
      },
    ],
    sectors: [
      "Multi-generation Jewellery & Export Houses",
      "Industrial Manufacturing & Dealer Networks",
      "Educational Institutions & Hospital Groups",
      "Regional Enterprises Expanding Nationally",
    ],
    faqs: [
      {
        question: "Do we have to rip out Tally or our existing ERP?",
        answer:
          "Rarely. Most successful projects keep accounting where it works and build clean web portals, RFQ workflows, or reporting layers around it.",
      },
      {
        question: "How do you make sure our staff actually uses the new system?",
        answer:
          "We interview the coordinators and managers during discovery, keep screens mobile-friendly and simple, and release one workflow at a time rather than dropping a 50-screen manual on Monday.",
      },
      {
        question: "Can we start with just a roadmap before committing to a build?",
        answer:
          "Yes. A short paid discovery ends with a written architecture and phased quote that you can build with us or take to any other engineering team.",
      },
    ],
  },
};
