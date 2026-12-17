import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { WhatsAppCta } from "@/components/conversion/whatsapp-cta";
import { LeadForm } from "@/components/forms/lead-form";
import { AiToolCards } from "@/components/home/ai-tool-cards";
import { KineticHeadline } from "@/components/motion/kinetic-text";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  homeAiTools,
  homeBuyers,
  homeContact,
  homeData,
  homeEngagement,
  homeFaq,
  homeHero,
  homeIndustries,
  homeInsights,
  homeProcess,
  homeProof,
  homeServices,
  homeTools,
} from "@/content/home";
import { keywordMap } from "@/content/seo/keyword-map";
import { createMetadata } from "@/lib/seo";
import {
  faqSchema,
  JsonLd,
  localBusinessSchema,
  organizationSchema,
  websiteSchema,
} from "@/lib/schema";

export const metadata = createMetadata({
  title: keywordMap.home.title,
  description: keywordMap.home.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          localBusinessSchema(),
          websiteSchema(),
          faqSchema(homeFaq.items),
        ]}
      />

      <section className="relative isolate min-h-[100svh] overflow-hidden bg-void text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(245,158,11,0.12),transparent_55%)]"
          aria-hidden
        />
        <Container className="relative z-10 flex min-h-[100svh] flex-col justify-end pb-16 pt-[calc(var(--header-height)+3rem)]">
          <p className="max-w-xl text-sm text-white/70">{homeHero.eyebrow}</p>
          <div className="mt-6">
            <KineticHeadline text={homeHero.headline} className="text-white" />
          </div>
          <p className="mt-8 max-w-xl text-body-lg text-white/75">{homeHero.sub}</p>
          <div className="mt-10 flex flex-wrap items-start gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href={homeHero.primaryCta.href}>
                {homeHero.primaryCta.label}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <WhatsAppCta intent="Homepage" label="Chat on WhatsApp" showSla />
          </div>
        </Container>
      </section>

      <section className="border-b border-border py-8">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            {homeTools.eyebrow}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {homeTools.items.map((tool) => (
              <li key={tool} className="text-sm text-ink">
                {tool}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-paper section-y">
        <Container>
          <Reveal>
            <p className="eyebrow">{homeServices.eyebrow}</p>
            <h2 className="mt-4 max-w-[14ch] text-display text-ink">{homeServices.title}</h2>
          </Reveal>
          <ol className="mt-14 divide-y divide-border border-y border-border">
            {homeServices.items.map((service, index) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="grid gap-4 py-7 md:grid-cols-12 md:items-baseline"
                >
                  <span className="font-mono text-sm text-saffron md:col-span-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-h3 text-ink md:col-span-5">{service.name}</span>
                  <span className="text-sm text-muted md:col-span-5">{service.summary}</span>
                  <span className="text-sm font-semibold text-saffron md:col-span-1 md:text-right">
                    View
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-border section-y scroll-mt-28" id="assistant-open">
        <Container>
          <p className="eyebrow">{homeAiTools.eyebrow}</p>
          <h2 className="mt-4 max-w-[16ch] text-display text-ink">{homeAiTools.title}</h2>
          <p className="mt-4 max-w-2xl text-sm text-muted">
            AI covers basic site questions. Sales and scoping stay with a person on WhatsApp.
          </p>
          <AiToolCards />
        </Container>
      </section>

      <section className="border-t border-border section-y">
        <Container>
          <p className="eyebrow">{homeProcess.eyebrow}</p>
          <h2 className="mt-4 text-display text-ink">{homeProcess.title}</h2>
          <ol className="mt-14 grid gap-8 md:grid-cols-4">
            {homeProcess.steps.map((step) => (
              <li key={step.number}>
                <p className="font-mono text-sm text-saffron">{step.number}</p>
                <h3 className="mt-3 text-h4 text-ink">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-border section-y">
        <Container>
          <p className="eyebrow">{homeProof.eyebrow}</p>
          <h2 className="mt-4 max-w-[16ch] text-display text-ink">{homeProof.title}</h2>
          <p className="mt-4 max-w-2xl text-sm text-muted">
            Illustrative engagement patterns — not published client results. Same stories on{" "}
            <Link href="/work" className="font-semibold text-saffron">
              Work
            </Link>
            .
          </p>
          <div className="mt-12 space-y-10">
            {homeProof.items.map((study) => (
              <article key={study.slug} className="border-t border-border pt-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-saffron">
                  {study.label}
                </p>
                <h3 className="mt-3 text-h2 text-ink">{study.title}</h3>
                <div className="mt-6 grid gap-6 lg:grid-cols-3">
                  <div>
                    <p className="text-xs font-semibold text-ink">Problem</p>
                    <p className="mt-2 text-sm text-muted">{study.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-ink">Solution</p>
                    <p className="mt-2 text-sm text-muted">{study.approach}</p>
                  </div>
                  <ul className="space-y-2">
                    <li className="text-xs font-semibold text-ink">Outcome focus</li>
                    {study.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="border border-border px-3 py-2 text-sm text-muted"
                      >
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-4 text-xs text-muted">{study.note}</p>
              </article>
            ))}
          </div>
          <Link href="/work" className="mt-8 inline-flex text-sm font-semibold text-saffron">
            All proof
          </Link>
        </Container>
      </section>

      <section className="border-t border-border section-y">
        <Container>
          <p className="eyebrow">{homeIndustries.eyebrow}</p>
          <h2 className="mt-4 text-h1 text-ink">{homeIndustries.title}</h2>
          <ul className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {homeIndustries.items.map((industry) => (
              <li key={industry.slug} className="bg-paper p-5">
                <Link href={`/industries/${industry.slug}`} className="text-sm font-semibold text-ink">
                  {industry.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-border section-y">
        <Container>
          <p className="eyebrow">{homeBuyers.eyebrow}</p>
          <h2 className="mt-4 text-h1 text-ink">{homeBuyers.title}</h2>
          <div className="mt-10 grid gap-px border border-border bg-border lg:grid-cols-3">
            {homeBuyers.items.map((mode) => (
              <article key={mode.id} className="bg-paper p-8">
                <h3 className="text-h4 text-ink">{mode.title}</h3>
                <p className="mt-3 text-sm text-muted">{mode.description}</p>
                <Link href={mode.href} className="mt-4 inline-flex text-sm font-semibold text-saffron">
                  Continue
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-void text-white section-y">
        <Container>
          <p className="eyebrow text-saffron">{homeEngagement.eyebrow}</p>
          <h2 className="mt-4 text-h1 text-white">{homeEngagement.title}</h2>
          <p className="mt-4 max-w-2xl text-sm text-white/65">{homeEngagement.note}</p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {homeEngagement.models.map((model) => (
              <article key={model.id} className="border border-white/15 p-6">
                <h3 className="text-h4 text-white">{model.name}</h3>
                <p className="mt-2 text-saffron">
                  {model.inr} · {model.usd}
                </p>
                <p className="mt-3 text-sm text-white/65">{model.note}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm">
            <Link href="/estimate" className="font-semibold text-saffron">
              Cost estimator
            </Link>
            <Link href="/jaipur" className="text-white/80">
              Jaipur hub
            </Link>
            <Link href="/offshore-development" className="text-white/80">
              Offshore
            </Link>
            <Link href="/trust" className="text-white/80">
              Trust center
            </Link>
          </div>
        </Container>
      </section>

      <section className="border-t border-border section-y">
        <Container className="max-w-3xl">
          <h2 className="text-h2 text-ink">{homeData.title}</h2>
          <ul className="mt-6 space-y-3">
            {homeData.items.map((item) => (
              <li key={item} className="border-t border-border pt-3 text-sm text-muted">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-border section-y">
        <Container>
          <p className="eyebrow">{homeInsights.eyebrow}</p>
          <h2 className="mt-4 text-h1 text-ink">{homeInsights.title}</h2>
          <ul className="mt-10 divide-y divide-border border-y border-border">
            {homeInsights.items.map((article) => (
              <li key={article.slug}>
                <Link href={`/insights/${article.slug}`} className="block py-5 text-h4 text-ink">
                  {article.h1}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-border section-y">
        <Container className="max-w-3xl">
          <p className="eyebrow">{homeFaq.eyebrow}</p>
          <h2 className="mt-4 text-h1 text-ink">{homeFaq.title}</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {homeFaq.items.map((item) => (
              <details key={item.question} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {item.question}
                </summary>
                <p className="pb-5 text-sm text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-void text-white section-y">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-saffron">{homeContact.eyebrow}</p>
            <h2 className="mt-4 text-h1 text-white">{homeContact.title}</h2>
            <p className="mt-5 text-body-lg text-white/70">{homeContact.description}</p>
            <div className="mt-8">
              <WhatsAppCta intent="Homepage final CTA" showSla />
            </div>
          </div>
          <div className="lg:col-span-7">
            <LeadForm formType="home" />
          </div>
        </Container>
      </section>
    </>
  );
}
