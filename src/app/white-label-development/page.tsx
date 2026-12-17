import Link from "next/link";

import { WhatsAppCta } from "@/components/conversion/whatsapp-cta";
import { NetworkLinks } from "@/components/sections/network-links";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "White Label Web Development India | Aanjaneya Technology",
  description:
    "White-label web and software delivery for agencies: your brand, our build, NDA, staging access, WhatsApp coordination.",
  path: "/white-label-development",
});

export default function WhiteLabelPage() {
  return (
    <>
      <section className="section-ink section-y">
        <Container>
          <p className="eyebrow text-saffron">White label</p>
          <h1 className="mt-4 max-w-4xl text-display text-white">
            White-label web development for agencies.
          </h1>
          <p className="mt-6 max-w-2xl text-body-lg text-white/70">
            You own the client relationship. We build under NDA, on staging you
            control, with a single engagement lead.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href="/contact?intent=Partnership">Partnership enquiry</Link>
            </Button>
            <WhatsAppCta intent="White-label partnership" />
          </div>
        </Container>
      </section>
      <section className="section-paper section-y">
        <Container className="max-w-3xl space-y-4 text-body-lg text-muted">
          <p>
            Typical work: marketing sites, portals, WhatsApp/CRM wiring, and
            internal RAG pilots your team presents as your own delivery — when the
            contract allows.
          </p>
          <p>
            We do not poach your clients. We do not put our logo on their site
            unless you ask. Commercials follow{" "}
            <Link href="/estimate" className="underline">
              published bands
            </Link>
            .
          </p>
        </Container>
      </section>
      <NetworkLinks />
    </>
  );
}
