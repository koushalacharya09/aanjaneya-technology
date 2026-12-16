import Link from "next/link";

import { NetworkLinks } from "@/components/sections/network-links";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { keywordMap } from "@/content/seo/keyword-map";
import { site } from "@/content/site";
import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema, JsonLd, organizationSchema } from "@/lib/schema";

export const metadata = createMetadata({
  title: keywordMap.about.title,
  description: keywordMap.about.description,
  path: "/about",
});

const principles = [
  {
    title: "Scope before stack",
    description:
      "We write the problem, users, and out-of-scope list before choosing tools.",
  },
  {
    title: "One accountable team",
    description:
      "Strategy, design, engineering and measurement stay with the same engagement lead.",
  },
  {
    title: "You own the work",
    description:
      "Code, content and accounts transfer on the terms in the statement of work.",
  },
  {
    title: "Written decisions",
    description:
      "Calls produce notes. Changes to scope are priced before they are built.",
  },
] as const;

export default function AboutPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <JsonLd data={[organizationSchema(), breadcrumbSchema(crumbs)]} />
      <section className="section-ink section-y">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-saffron">About</p>
            <h1 className="mt-5 text-display text-white">
              A Jaipur headquarters. Delivery wherever the work is.
            </h1>
          </div>
          <p className="text-body-lg text-white/70 lg:col-span-4 lg:pt-16">
            {site.tagline} We take fixed-scope builds, dedicated teams and
            retainers for companies in India and for clients in the UK, EU, US
            and Middle East.
          </p>
        </Container>
      </section>

      <section className="section-paper section-y">
        <Container className="grid gap-px border border-border bg-border md:grid-cols-2">
          {principles.map((item) => (
            <article key={item.title} className="bg-paper p-8 md:p-10">
              <h2 className="text-h3 text-ink">{item.title}</h2>
              <p className="mt-3 max-w-md text-body text-muted">{item.description}</p>
            </article>
          ))}
        </Container>
      </section>

      <section className="border-t border-border section-y">
        <Container className="grid gap-8 lg:grid-cols-12">
          <h2 className="text-h2 text-ink lg:col-span-5">How an engagement starts</h2>
          <ol className="space-y-6 lg:col-span-7">
            {[
              "A consultation to confirm the problem is one we should take.",
              "A written proposal: outcome, scope, timeline, price, and what we will not do.",
              "Build in reviewable stages, with a staging URL and a weekly note.",
              "Handoff: access, documentation, and the next 90 days of work if you want it.",
            ].map((step, index) => (
              <li key={step} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-border pt-6">
                <span className="font-mono text-sm text-saffron">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-body-lg text-ink">{step}</p>
              </li>
            ))}
          </ol>
        </Container>
        <Container className="mt-12 flex flex-wrap gap-3">
          <Button asChild variant="primary" size="lg">
            <Link href={site.primaryCta.href}>{site.primaryCta.label}</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/global-delivery">Global delivery</Link>
          </Button>
        </Container>
      </section>
      <NetworkLinks />
    </>
  );
}
