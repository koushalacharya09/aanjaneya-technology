import Link from "next/link";

import { WhatsAppCta } from "@/components/conversion/whatsapp-cta";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { caseStudies } from "@/content/proof";
import { keywordMap } from "@/content/seo/keyword-map";
import { site } from "@/content/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: keywordMap.work.title,
  description: keywordMap.work.description,
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <section className="section-ink section-y">
        <Container>
          <p className="eyebrow text-saffron">Work · Proof</p>
          <h1 className="mt-4 max-w-4xl text-display text-white">
            Illustrative patterns. Named clients when permitted.
          </h1>
          <p className="mt-5 max-w-2xl text-body-lg text-white/70">
            We do not invent logos or percentage results. These cards show how we
            typically structure engagements. Ask on WhatsApp for a comparable outline
            for your brief.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href={site.proposalCta.href}>{site.proposalCta.label}</Link>
            </Button>
            <WhatsAppCta intent="Work / proof enquiry" variant="whatsapp" />
          </div>
        </Container>
      </section>
      <section className="section-paper section-y">
        <Container className="space-y-14">
          {caseStudies.map((study) => (
            <article key={study.slug} className="border-t border-border pt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-saffron">
                {study.label}
              </p>
              <h2 className="mt-3 text-h2 text-ink">{study.title}</h2>
              <div className="mt-6 grid gap-8 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-6">
                  <p className="text-sm text-muted">
                    <span className="font-semibold text-ink">Problem. </span>
                    {study.problem}
                  </p>
                  <p className="text-sm text-muted">
                    <span className="font-semibold text-ink">Solution. </span>
                    {study.approach}
                  </p>
                  <p className="text-xs text-muted">{study.note}</p>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-sm font-semibold text-ink">Outcome focus</p>
                  <ul className="mt-3 space-y-3">
                    {study.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="border border-border px-4 py-3 text-sm text-muted"
                      >
                        {outcome}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-muted">
                    Stack: {study.stack.join(" · ")}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </Container>
      </section>
    </>
  );
}
