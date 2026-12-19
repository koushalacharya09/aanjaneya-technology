import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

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
          <p className="eyebrow text-saffron">System Blueprints</p>
          <h1 className="mt-4 max-w-4xl text-h1 text-white">
            How we architect websites, lead engines, and internal AI.
          </h1>
          <p className="mt-5 max-w-2xl text-body-lg text-white/70">
            Many client builds sit under NDA or white-label agreements. Below are
            three reference architectures showing the exact way we solve export
            RFQs, multi-city lead routing, and grounded internal knowledge systems.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href={site.proposalCta.href}>{site.proposalCta.label}</Link>
            </Button>
            <WhatsAppCta intent="Work / blueprint enquiry" variant="whatsapp" />
          </div>
        </Container>
      </section>
      <section className="section-paper section-y">
        <Container className="space-y-8">
          {caseStudies.map((study) => (
            <article
              key={study.slug}
              className="rounded-lg border border-border bg-paper p-7 md:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-saffron">
                  {study.label}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  {study.flow.map((node, idx) => (
                    <span key={node} className="inline-flex items-center gap-2">
                      <span className="rounded border border-border bg-surface-elevated px-2.5 py-1 font-medium text-ink">
                        {node}
                      </span>
                      {idx < study.flow.length - 1 ? (
                        <ArrowRight className="size-3 text-saffron" aria-hidden />
                      ) : null}
                    </span>
                  ))}
                </div>
              </div>
              <h2 className="mt-4 text-h2 text-ink">{study.title}</h2>
              <div className="mt-6 grid gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-6">
                  <p className="text-sm leading-relaxed text-muted">
                    <span className="font-semibold text-ink">The bottleneck: </span>
                    {study.problem}
                  </p>
                  <p className="text-sm leading-relaxed text-muted">
                    <span className="font-semibold text-ink">What we build: </span>
                    {study.approach}
                  </p>
                  <p className="text-xs text-muted">{study.note}</p>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-sm font-semibold text-ink">Operational result</p>
                  <ul className="mt-3 space-y-2.5">
                    {study.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 rounded-md border border-border px-4 py-3 text-sm text-muted"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-saffron"
                          aria-hidden
                        />
                        <span>{outcome}</span>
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
