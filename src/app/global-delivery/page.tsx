import Link from "next/link";

import { NetworkLinks } from "@/components/sections/network-links";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { keywordMap } from "@/content/seo/keyword-map";
import { site } from "@/content/site";
import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema, JsonLd, serviceSchema } from "@/lib/schema";

export const metadata = createMetadata({
  title: keywordMap.globalDelivery.title,
  description: keywordMap.globalDelivery.description,
  path: "/global-delivery",
});

const blocks = [
  {
    title: "Engagement models",
    body: "Fixed scope when the release has an edge and a date. A dedicated team when the backlog will move and you have a product owner in the reviews. A retainer when a live system needs a named monthly capacity. We do not sell unnamed staff augmentation.",
  },
  {
    title: "Timezones",
    body: "The team works on IST. UK and EU clients take a morning slot that falls in our afternoon. US East Coast reviews are a scheduled evening in India, not an all-day shift. Middle East hours sit inside the IST working day. The standing slot is written into the statement of work.",
  },
  {
    title: "Communication",
    body: "One weekly review on a staging URL. A written note the same day: decided, changed, blocked. One approver on your side. Chat is for unblocking. It is not the record. If approvals stop, the date moves.",
  },
  {
    title: "NDA and IP",
    body: "An NDA precedes customer data, pricing and unreleased designs. Code, design and copy created for the engagement assign to you on payment, as the statement of work states. Pre-existing tools and third-party licences are listed and stay under their own terms. Repositories can live in your organisation from day one.",
  },
  {
    title: "Payment",
    body: "INR for Indian contracting entities. USD for overseas entities. Milestones match artefacts you can open: signed scope, staging, production, and a short hypercare window. We do not invoice invisible effort.",
  },
] as const;

export default function GlobalDeliveryPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Global delivery", path: "/global-delivery" },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          serviceSchema({
            name: "Global software delivery",
            description: keywordMap.globalDelivery.description,
            path: "/global-delivery",
          }),
        ]}
      />
      <section className="section-ink section-y">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-saffron">Global delivery</p>
            <h1 className="mt-5 text-display text-white">
              Offshore delivery from Jaipur, on a clock we state.
            </h1>
          </div>
          <p className="text-body-lg text-white/70 lg:col-span-4 lg:pt-20">
            For buyers in India and for clients in the UK, EU, US and Middle East.
            Remote by default. A visit only when discovery cannot be done on a call.
          </p>
        </Container>
      </section>
      <section className="section-paper section-y">
        <Container className="divide-y divide-border border-y border-border">
          {blocks.map((block, index) => (
            <article key={block.title} className="grid gap-4 py-10 md:grid-cols-12">
              <p className="font-mono text-sm text-saffron md:col-span-2">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="text-h3 text-ink md:col-span-3">{block.title}</h2>
              <p className="text-body text-muted md:col-span-7">{block.body}</p>
            </article>
          ))}
        </Container>
        <Container className="mt-12 flex flex-wrap gap-3">
          <Button asChild variant="primary" size="lg">
            <Link href={site.proposalCta.href}>{site.proposalCta.label}</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/insights/what-global-buyers-should-expect">
              What buyers should expect
            </Link>
          </Button>
        </Container>
      </section>
      <NetworkLinks />
    </>
  );
}
