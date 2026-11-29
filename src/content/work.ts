import { media } from "@/content/media";

export type WorkLabel = "Own venture" | "Internal" | "Client";

export type WorkProject = {
  slug: string;
  name: string;
  label: WorkLabel;
  category: string;
  outcome: string;
  overview: string;
  problem: string;
  approach: string;
  techStack: string[];
  image: { src: string; alt: string };
  imageNote: string;
  screenshotsNote: string;
  outcomeDetail: string;
};

export const workProjects: WorkProject[] = [
  {
    slug: "diksha-education",
    name: "Diksha Education",
    label: "Own venture",
    category: "Education platform",
    outcome: "Parent-facing site and enquiry paths for programmes and admissions.",
    overview:
      "Diksha Education is an education venture we founded and operate. The digital layer covers programme clarity, trust for parents, and enquiry capture that matches how admissions actually run.",
    problem:
      "Parents needed a clear, mobile-first place to understand programmes and reach the team—without a cluttered brochure site or broken forms.",
    approach:
      "We scoped pages around real parent questions, built a simple enquiry flow, and kept content editable so the team can update batches and notices without waiting on a developer.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Form + WhatsApp handoff"],
    image: media.workPlaceholder,
    imageNote: "[PLACEHOLDER: device mockup]",
    screenshotsNote: "[PLACEHOLDER: screenshots]",
    outcomeDetail: "[PLACEHOLDER: measured outcomes]",
  },
  {
    slug: "shree-gajanan-caterers",
    name: "Shree Gajanan Caterers",
    label: "Client",
    category: "Brand identity",
    outcome: "Brand system for events and corporate catering touchpoints.",
    overview:
      "Brand identity for a catering business—mark, type, and materials that feel consistent across proposals, menus, and social posts.",
    problem:
      "The business looked different on every PDF and WhatsApp broadcast, which weakened trust with corporate and wedding buyers.",
    approach:
      "We defined a simple identity system, usage rules, and starter templates so the team can stay on-brand without a designer on every ask.",
    techStack: ["Brand guidelines", "Print + digital templates", "Social kit"],
    image: media.workPlaceholder,
    imageNote: "[PLACEHOLDER: device mockup]",
    screenshotsNote: "[PLACEHOLDER: screenshots]",
    outcomeDetail: "[PLACEHOLDER: measured outcomes]",
  },
  {
    slug: "pravah",
    name: "PRAVAH",
    label: "Internal",
    category: "Data analytics",
    outcome: "Analytics project turning operational data into clearer decisions.",
    overview:
      "PRAVAH is an internal data analytics project focused on clean pipelines, readable dashboards, and decision-ready views for operators—not vanity charts.",
    problem:
      "Raw operational data lived in spreadsheets and siloed tools, so leaders could not see the same numbers in one place.",
    approach:
      "We mapped the decisions that matter first, then built a practical analytics stack and views around those questions.",
    techStack: ["Python", "SQL", "Dashboards", "Data modelling"],
    image: media.workPlaceholder,
    imageNote: "[PLACEHOLDER: device mockup]",
    screenshotsNote: "[PLACEHOLDER: screenshots]",
    outcomeDetail: "[PLACEHOLDER: measured outcomes]",
  },
  {
    slug: "brand-social-media-creatives",
    name: "Brand social media creatives",
    label: "Client",
    category: "Creative systems",
    outcome: "Campaign kits so teams publish with a consistent look every week.",
    overview:
      "Social creative systems and campaign kits—layouts, rules, and adaptable assets so brand teams publish with coherence instead of one-off posts.",
    problem:
      "Posts looked random week to week, and every campaign restarted design from scratch.",
    approach:
      "We built a modular creative kit: formats, typography, and swap-in content slots tied to the brand calendar.",
    techStack: ["Figma", "Brand templates", "Campaign playbooks"],
    image: media.workPlaceholder,
    imageNote: "[PLACEHOLDER: device mockup]",
    screenshotsNote: "[PLACEHOLDER: screenshots]",
    outcomeDetail: "[PLACEHOLDER: measured outcomes]",
  },
  {
    slug: "aanjaneya-technology-website",
    name: "Aanjaneya Technology website",
    label: "Internal",
    category: "Company website",
    outcome: "This marketing site—Jaipur SEO, lead capture, and clear service pages.",
    overview:
      "Our own company website: positioning for Jaipur businesses, service and industry pages, quote and audit flows, and WhatsApp-ready sales handoff.",
    problem:
      "We needed a credible home base that converts visitors into conversations without inventing case studies or padding claims.",
    approach:
      "We designed for clarity and conversion first—honest copy, structured SEO, and forms that feed follow-up on WhatsApp and phone.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "Vercel"],
    image: media.workPlaceholder,
    imageNote: "[PLACEHOLDER: device mockup]",
    screenshotsNote: "[PLACEHOLDER: screenshots]",
    outcomeDetail: "[PLACEHOLDER: measured outcomes]",
  },
];

export function getWorkProject(slug: string) {
  return workProjects.find((p) => p.slug === slug);
}

export function allWorkSlugs() {
  return workProjects.map((p) => p.slug);
}
