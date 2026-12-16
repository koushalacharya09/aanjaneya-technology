import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { keywordMap } from "@/content/seo/keyword-map";
import { site } from "@/content/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: keywordMap.work.title,
  description: keywordMap.work.description,
  path: "/work",
  noIndex: true,
});

export default function WorkPage() {
  return (
    <section className="section-ink section-y">
      <Container>
        <p className="eyebrow text-saffron">Work</p>
        <h1 className="mt-4 max-w-3xl text-h1 text-white">
          Case studies are published when a client approves them.
        </h1>
        <p className="mt-5 max-w-2xl text-body-lg text-white/70">
          We do not list venture names, logos, or outcomes without permission.
          Until that library exists, start with a scoped conversation.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="primary" size="lg">
            <Link href={site.proposalCta.href}>{site.proposalCta.label}</Link>
          </Button>
          <Button asChild variant="outlineDark" size="lg">
            <Link href="/services">View services</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
