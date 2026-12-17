import Link from "next/link";

import { WhatsAppCta } from "@/components/conversion/whatsapp-cta";
import { NetworkLinks } from "@/components/sections/network-links";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { jaipurServiceSlugs } from "@/content/pricing";
import { services, site } from "@/content/site";
import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, JsonLd } from "@/lib/schema";

export const metadata = createMetadata({
  title: "Website & Software Development Company in Jaipur | Aanjaneya",
  description:
    "Jaipur HQ for websites, software, SEO, AI and data. Local proof, WhatsApp response under 15 minutes IST, indicative starting prices.",
  path: "/jaipur",
});

const faqs = [
  {
    question: "Do you have a Jaipur office?",
    answer:
      "Yes. Jaipur is headquarters. On-site visits when discovery needs them; delivery is mostly remote with IST reviews.",
  },
  {
    question: "What do website projects start at?",
    answer:
      "Focused marketing sites often start around ₹1.5L depending on scope. See /estimate for indicative bands — not a quote.",
  },
  {
    question: "Do you only serve Jaipur?",
    answer:
      "No. Primary SEO market is Jaipur; we deliver across India and internationally from this HQ.",
  },
] as const;

export default function JaipurHubPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Jaipur", path: "/jaipur" },
  ];
  const localServices = services.filter((s) =>
    (jaipurServiceSlugs as readonly string[]).includes(s.slug),
  );

  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema([...faqs])]} />
      <section className="section-ink section-y">
        <Container>
          <p className="eyebrow text-saffron">Jaipur · HQ</p>
          <h1 className="mt-4 max-w-4xl text-display text-white">
            Website development company in Jaipur — with software, SEO and AI.
          </h1>
          <p className="mt-6 max-w-2xl text-body-lg text-white/70">
            Built for Jaipur buyers who also sell across India. WhatsApp-first follow-up.
            Indicative prices published. No fake logos.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href="/audit">Get a free AI website audit</Link>
            </Button>
            <WhatsAppCta intent="Jaipur hub" city="Jaipur" />
          </div>
        </Container>
      </section>
      <section className="section-paper section-y">
        <Container>
          <h2 className="text-h2 text-ink">Jaipur service pages</h2>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {localServices.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}/jaipur`}
                  className="flex flex-col gap-1 py-5 md:flex-row md:items-baseline md:justify-between"
                >
                  <span className="text-h4 text-ink">{service.name} in Jaipur</span>
                  <span className="text-sm text-saffron">Open</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted">
            Older neighbourhood landings (Malviya Nagar, C-Scheme, etc.) redirect here. Address:{" "}
            {site.address}. Phone: {site.phoneDisplay}.
          </p>
          <Link href="/locations/jaipur" className="mt-4 inline-flex text-sm font-semibold text-saffron">
            Long-form Jaipur location page
          </Link>
        </Container>
      </section>
      <section className="border-t border-border section-y">
        <Container className="max-w-3xl">
          <h2 className="text-h2 text-ink">FAQ</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {faqs.map((faq) => (
              <details key={faq.question} className="py-1">
                <summary className="cursor-pointer list-none py-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {faq.question}
                </summary>
                <p className="pb-4 text-sm text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
      <NetworkLinks />
    </>
  );
}
