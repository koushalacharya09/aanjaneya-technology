import Link from "next/link";

import { WhatsAppCta } from "@/components/conversion/whatsapp-cta";
import { NetworkLinks } from "@/components/sections/network-links";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { rateTable } from "@/content/pricing";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Offshore Web Development India | Aanjaneya Technology",
  description:
    "Outsource web and software development to a Jaipur team: IST overlap with UK/EU/US/Gulf, NDA/IP terms, USD or INR milestones.",
  path: "/offshore-development",
});

export default function OffshorePage() {
  return (
    <>
      <section className="section-ink section-y">
        <Container>
          <p className="eyebrow text-saffron">Offshore / India</p>
          <h1 className="mt-4 max-w-4xl text-display text-white">
            Hire dedicated developers in India — with a written scope.
          </h1>
          <p className="mt-6 max-w-2xl text-body-lg text-white/70">
            Not a résumé bench. Fixed scope, dedicated pod, or retainer from Jaipur.
            Timezone overlap stated. IP on payment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href="/get-a-quote">Request a proposal</Link>
            </Button>
            <WhatsAppCta intent="Offshore development" />
            <Button asChild variant="outlineDark" size="lg">
              <Link href="/global-delivery">Delivery terms</Link>
            </Button>
          </div>
        </Container>
      </section>
      <section className="section-paper section-y">
        <Container className="grid gap-6 md:grid-cols-3">
          {rateTable.models.map((model) => (
            <article key={model.id} className="border border-border p-6">
              <h2 className="text-h4 text-ink">{model.name}</h2>
              <p className="mt-2 text-saffron">
                {model.inr} · {model.usd}
              </p>
              <p className="mt-3 text-sm text-muted">{model.note}</p>
            </article>
          ))}
        </Container>
        <Container className="mt-10 max-w-3xl space-y-4 text-body text-muted">
          <p>
            For US, UK, UAE and EU buyers: standing overlap hours, weekly staging
            reviews, and WhatsApp/email handoff with a lead reference. See also{" "}
            <Link href="/white-label-development" className="underline">
              white-label development
            </Link>
            .
          </p>
          <p>{rateTable.currencyNote}</p>
        </Container>
      </section>
      <NetworkLinks />
    </>
  );
}
