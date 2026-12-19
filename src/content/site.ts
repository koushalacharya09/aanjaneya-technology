export const site = {
  name: "Aanjaneya Technology",
  shortName: "Aanjaneya",
  legalName: "Aanjaneya Technology",
  tagline:
    "Jaipur-headquartered technology partner for businesses across India and worldwide.",
  supportingLine:
    "Websites, software, AI and data solutions — built in Jaipur, delivered across India and globally.",
  description:
    "Aanjaneya Technology engineers websites, software, AI and data systems from Jaipur for companies across India and international markets.",
  locationLine:
    "Jaipur (HQ) · Serving Delhi NCR, Bengaluru, Mumbai, Pune, Hyderabad, Chennai, Kolkata, Ahmedabad · Global clients",
  officesLine:
    "Jaipur (HQ) · Serving Delhi NCR, Bengaluru, Mumbai, Pune, Hyderabad, Chennai, Kolkata, Ahmedabad · Global clients",
  phoneDisplay: "+91 8209679146",
  phoneE164: "+918209679146",
  whatsappNumber: "918209679146",
  /** Set a real inbox when ready; empty hides mailto until then */
  email: "",
  domain: "",
  address: "Jaipur, Rajasthan, India",
  addressLocality: "Jaipur",
  addressRegion: "Rajasthan",
  addressCountry: "IN",
  postalCode: "",
  geo: {
    latitude: 26.9124,
    longitude: 75.7873,
  },
  hoursDisplay: "Mon–Sat · 10:00–19:00 IST",
  hours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  city: "Jaipur",
  state: "Rajasthan",
  country: "India",
  copyrightYear: 2026,
  /** Empty URLs are hidden in UI until published */
  socials: {
    linkedin: "",
    instagram: "",
    facebook: "",
    x: "",
  },
  /** Primary close — AI audit magnet. Proposal / consultation are secondary paths. */
  primaryCta: { label: "Get a free AI website audit", href: "/audit" },
  proposalCta: { label: "Request a Proposal", href: "/get-a-quote" },
  secondaryCta: { label: "Chat on WhatsApp", href: "whatsapp" as const },
  consultationCta: { label: "Book a Consultation", href: "/contact" },
  /** Named WhatsApp desk — real person, not a bot (Webkul-style). */
  whatsappAgentName: "Aanjaneya desk",
  whatsappReplyPromise: "Replies within 1 hour, 10am–7pm IST (aim 15 min)",
  privacyNoticeVersion: "2026-12-16",
} as const;

export const contactLinks = {
  phoneHref: `tel:${site.phoneE164}`,
  whatsappHref: `https://wa.me/${site.whatsappNumber}`,
  whatsappWithMessage: (message: string) =>
    `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`,
  emailHref: site.email ? `mailto:${site.email}` : "",
} as const;

export const publishedSocials = (
  [
    { label: "LinkedIn", href: site.socials.linkedin },
    { label: "Instagram", href: site.socials.instagram },
    { label: "Facebook", href: site.socials.facebook },
    { label: "X", href: site.socials.x },
  ] as const
).filter((item) => Boolean(item.href));

export const services = [
  {
    slug: "website-software-development",
    name: "Website & Software Development",
    summary:
      "Custom websites and software built around how your business actually works.",
    deliverables: [
      "Business websites & landing pages",
      "Custom web apps & portals",
      "E-commerce & enquiry systems",
    ],
  },
  {
    slug: "digital-marketing-seo",
    name: "Digital Marketing & SEO",
    summary:
      "Search, content and measurement for companies selling in India and abroad.",
    deliverables: [
      "Technical & local SEO",
      "Content & landing pages",
      "Campaign measurement",
    ],
  },
  {
    slug: "data-science-analytics",
    name: "Data Science & Analytics",
    summary:
      "Turn business data into clearer decisions and measurable outcomes.",
    deliverables: [
      "Dashboards & reporting",
      "Pipeline hygiene",
      "Decision models",
    ],
  },
  {
    slug: "ai-automation",
    name: "AI & Automation",
    summary:
      "Reduce manual work with practical AI and automation for your team.",
    deliverables: [
      "Workflow automation",
      "AI assistants for ops",
      "Lead routing & follow-ups",
    ],
  },
  {
    slug: "branding-creative",
    name: "Branding & Creative Solutions",
    summary:
      "A clear brand identity that feels premium and consistent across every touchpoint.",
    deliverables: [
      "Brand identity systems",
      "Creative for web & social",
      "Guidelines & templates",
    ],
  },
  {
    slug: "digital-transformation",
    name: "Digital Transformation",
    summary:
      "Modernise operations with the right digital systems—not tools for their own sake.",
    deliverables: [
      "Systems roadmap",
      "Process digitisation",
      "Tooling & change support",
    ],
  },
] as const;

export const industries = [
  {
    slug: "jewellery",
    name: "Jewellery Brands & Showrooms",
    hoverSolution: "Premium catalogue sites and WhatsApp enquiry flows",
    priority: true,
  },
  {
    slug: "textiles-exports",
    name: "Textiles, Handicrafts & Exports",
    hoverSolution: "Catalogue sites and wholesale enquiry systems",
    priority: true,
  },
  {
    slug: "schools-colleges",
    name: "Schools & Colleges",
    hoverSolution: "Admission enquiries, notices, and parent-facing portals",
    priority: true,
  },
  {
    slug: "coaching-institutes",
    name: "Coaching Institutes",
    hoverSolution: "Course pages, lead capture, and batch communication",
    priority: false,
  },
  {
    slug: "healthcare",
    name: "Hospitals & Healthcare",
    hoverSolution: "Doctor profiles, appointment intent, and trust-first design",
    priority: true,
  },
  {
    slug: "hospitality",
    name: "Hotels & Restaurants",
    hoverSolution: "Booking intent, menus, and local discovery",
    priority: false,
  },
  {
    slug: "manufacturing",
    name: "Manufacturers & Factories",
    hoverSolution: "Capability sites, RFQ flows, and B2B credibility",
    priority: true,
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    hoverSolution: "Project pages, lead qualification, and listing clarity",
    priority: false,
  },
  {
    slug: "temples-religious-trusts",
    name: "Temples & Religious Trusts",
    hoverSolution: "Donation clarity, event updates, and community trust",
    priority: false,
  },
  {
    slug: "retail-local-business",
    name: "Retail & Local Businesses",
    hoverSolution: "Google presence, offers, and enquiry conversion",
    priority: true,
  },
  {
    slug: "professional-services",
    name: "CA, Law & Professional Firms",
    hoverSolution: "Credibility sites and discreet enquiry routing",
    priority: false,
  },
  {
    slug: "logistics-ecommerce",
    name: "Logistics, Ecommerce & D2C",
    hoverSolution: "Storefronts, lane pages, and ops-ready lead flows",
    priority: false,
  },
  {
    slug: "startups",
    name: "Startups & Enterprises",
    hoverSolution: "Product sites, MVPs, and scalable digital systems",
    priority: false,
  },
] as const;

export const priorityIndustries = industries.filter((i) => i.priority);

export type ServiceSlug = (typeof services)[number]["slug"];
export type IndustrySlug = (typeof industries)[number]["slug"];

export const insightLinks = [
  {
    slug: "website-development-cost-jaipur-2026",
    label: "Website development cost in Jaipur, 2026",
    description: "Real Jaipur price bands, timelines and quote traps.",
  },
  {
    slug: "website-development-cost-india-2026",
    label: "Website development cost in India, 2026",
    description: "Ranges, exclusions and how to compare quotes.",
  },
  {
    slug: "hiring-offshore-development-partner-india",
    label: "Hiring an offshore development partner in India",
    description: "Overlap, IP, commercials and what to test first.",
  },
  {
    slug: "ai-automation-for-smes",
    label: "AI automation for SMEs",
    description: "Where automation pays, and where it does not.",
  },
  {
    slug: "scoping-a-software-project",
    label: "How to scope a software project",
    description: "Decisions that keep a build estimable.",
  },
  {
    slug: "seo-for-multi-city-companies-india",
    label: "SEO for multi-city companies in India",
    description: "One site, several cities, no doorway pages.",
  },
  {
    slug: "what-global-buyers-should-expect",
    label: "What global buyers should expect",
    description: "Cadence, timezones and handoff from a Jaipur team.",
  },
] as const;

export const primaryNav = [
  {
    label: "Services",
    href: "/services",
    children: services.map((service) => ({
      label: service.name,
      href: `/services/${service.slug}`,
      description: service.summary,
    })),
  },
  {
    label: "Industries",
    href: "/industries",
    children: priorityIndustries.map((industry) => ({
      label: industry.name,
      href: `/industries/${industry.slug}`,
      description: industry.hoverSolution,
    })),
  },
  { label: "Work", href: "/work" },
  { label: "Jaipur", href: "/jaipur" },
  {
    label: "Insights",
    href: "/insights",
    children: insightLinks.map((article) => ({
      label: article.label,
      href: `/insights/${article.slug}`,
      description: article.description,
    })),
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNav = {
  company: [
    { label: "About", href: "/about" },
    { label: "Work / Proof", href: "/work" },
    { label: "Insights", href: "/insights" },
    { label: "Global Delivery", href: "/global-delivery" },
    { label: "Trust center", href: "/trust" },
    { label: "Compare", href: "/compare" },
    { label: "Jaipur hub", href: "/jaipur" },
    { label: "Offshore", href: "/offshore-development" },
    { label: "White label", href: "/white-label-development" },
    { label: "AI audit", href: "/audit" },
    { label: "Cost estimator", href: "/estimate" },
    { label: "Contact", href: "/contact" },
    { label: "Request a Proposal", href: "/get-a-quote" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms", href: "/terms" },
  ],
} as const;

export const leadStatuses = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "PROPOSAL_SENT",
  "WON",
  "LOST",
  "SPAM",
] as const;

export type LeadStatus = (typeof leadStatuses)[number];

export const budgetRanges = [
  "Under ₹25k",
  "₹25k–75k",
  "₹75k–2L",
  "₹2L+",
  "Not sure",
] as const;

export const preferredContactMethods = ["Call", "WhatsApp", "Email"] as const;

export const marqueeCapabilities = [
  "Website Development",
  "Custom Software",
  "SEO",
  "AI Automation",
  "Data Analytics",
  "Branding",
  "Digital Transformation",
  "E-commerce",
  "CRM Solutions",
] as const;

export const techStackGroups = [
  {
    label: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Backend",
    items: ["Node.js", "PostgreSQL", "Prisma", "REST / Route Handlers"],
  },
  {
    label: "Data & AI",
    items: ["Analytics dashboards", "Automation workflows", "Practical AI assistants"],
  },
  {
    label: "Cloud & DevOps",
    items: ["Vercel", "CI/CD", "Monitoring basics"],
  },
  {
    label: "Marketing tools",
    items: ["GA4", "Search Console", "Tag hygiene", "CRM stubs"],
  },
] as const;
