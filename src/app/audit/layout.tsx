import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Free AI Website Audit | Aanjaneya Technology",
  description:
    "Free AI website audit: PageSpeed performance, SEO and accessibility scores. Full brief unlocks via WhatsApp. Jaipur HQ.",
  path: "/audit",
});

export default function AuditLayout({ children }: { children: React.ReactNode }) {
  return children;
}
