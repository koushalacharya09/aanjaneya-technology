import Link from "next/link";

import { WhatsAppCta } from "@/components/conversion/whatsapp-cta";
import { NetworkLinks } from "@/components/sections/network-links";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { trustCommitments } from "@/content/proof";
import { keywordMap } from "@/content/seo/keyword-map";
import { site } from "@/content/site";
import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

export const metadata = createMetadata({
  title: keywordMap.trust.title,
  description: keywordMap.trust.description,
  path: "/trust",
});

export default function TrustPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Trust", path: "/trust" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <section className="section-ink section-y">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-saffron">Trust center</p>
            <h1 className="mt-5 text-display text-white">
              How we handle NDA, IP, access, and response time.
            </h1>
          </div>
          <p className="text-body-lg text-white/70 lg:col-span-4 lg:pt-20">
            For India enterprise buyers and global teams who need the rules before the demo.
          </p>
        </Container>
      </section>
      <section className="section-paper section-y">
        <Container className="grid gap-px border border-border bg-border md:grid-cols-2">
          {trustCommitments.map((item) => (
            <article key={item.title} className="bg-paper p-8">
              <h2 className="text-h3 text-ink">{item.title}</h2>
              <p className="mt-3 text-sm text-muted">{item.body}</p>
            </article>
          ))}
        </Container>
        <Container className="mt-12 flex flex-wrap gap-3">
          <Button asChild variant="primary" size="lg">
            <Link href={site.primaryCta.href}>{site.primaryCta.label}</Link>
          </Button>
          <WhatsAppCta intent="Trust center questions" />
          <Button asChild variant="secondary" size="lg">
            <Link href="/global-delivery">Global delivery</Link>
          </Button>
        </Container>
      </section>
      <NetworkLinks />
    </>
  );
}
