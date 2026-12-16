import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { AbstractField } from "@/components/home/abstract-field";
import { WhatsAppCta } from "@/components/conversion/whatsapp-cta";
import { LeadForm } from "@/components/forms/lead-form";
import { KineticHeadline } from "@/components/motion/kinetic-text";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  homeBuyers,
  homeContact,
  homeDelivery,
  homeFaq,
  homeHero,
  homeIndustries,
  homeInsights,
  homeProcess,
  homeProof,
  homeServices,
  homeStack,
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

      <section className="relative isolate min-h-[100svh] bg-void text-white">
        <div className="grid min-h-[100svh] lg:grid-cols-12">
          <Container className="relative z-10 flex flex-col justify-end pb-16 pt-[calc(var(--header-height)+3rem)] lg:col-span-7 lg:max-w-none">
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
              <Button asChild variant="outlineDark" size="lg">
                <Link href={homeHero.secondaryCta.href}>{homeHero.secondaryCta.label}</Link>
              </Button>
              <WhatsAppCta
                intent="Homepage consultation"
                variant="whatsapp"
                label="WhatsApp now"
                showSla
              />
            </div>
          </Container>
          <div className="relative hidden min-h-[40vh] lg:col-span-5 lg:block">
            <AbstractField className="absolute inset-0 h-full w-full" />
          </div>
        </div>
      </section>

      <section className="border-b border-border section-y">
        <Container>
          <p className="eyebrow">{homeBuyers.eyebrow}</p>
          <h2 className="mt-4 max-w-[16ch] text-display text-ink">{homeBuyers.title}</h2>
          <div className="mt-12 grid gap-px border border-border bg-border lg:grid-cols-3">
            {homeBuyers.items.map((mode) => (
              <article key={mode.id} className="bg-paper p-8">
                <h3 className="text-h3 text-ink">{mode.title}</h3>
                <p className="mt-3 text-sm text-muted">{mode.description}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={mode.href} className="text-sm font-semibold text-saffron">
                    Continue
                  </Link>
                  <WhatsAppCta
                    intent={mode.waIntent}
                    label="WhatsApp"
                    size="sm"
                    className="inline-flex"
                  />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-paper section-y">
        <Container>
          <p className="eyebrow">{homeProof.eyebrow}</p>
          <h2 className="mt-4 max-w-[18ch] text-display text-ink">{homeProof.title}</h2>
          <div className="mt-12 space-y-10">
            {homeProof.items.map((study) => (
              <article
                key={study.slug}
                className="grid gap-8 border-t border-border pt-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-saffron">
                    {study.label}
                  </p>
                  <h3 className="mt-3 text-h2 text-ink">{study.title}</h3>
                  <p className="mt-4 text-sm text-muted">{study.problem}</p>
                  <p className="mt-3 text-sm text-ink">{study.approach}</p>
                  <p className="mt-4 text-xs text-muted">{study.note}</p>
                </div>
                <div className="lg:col-span-7">
                  <dl className="grid gap-4 sm:grid-cols-3">
                    {study.metrics.map((metric) => (
                      <div key={metric.label} className="border border-border p-5">
                        <dt className="text-xs text-muted">{metric.label}</dt>
                        <dd className="mt-2 text-h2 text-ink">{metric.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {study.stack.map((item) => (
                      <li
                        key={item}
                        className="border border-border px-2 py-1 text-xs text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <Link href="/work" className="mt-10 inline-flex text-sm font-semibold text-saffron">
            All proof
          </Link>
        </Container>
      </section>

      <section className="border-t border-border section-y">
        <Container>
          <Reveal>
            <p className="eyebrow">{homeServices.eyebrow}</p>
            <h2 className="mt-4 max-w-[14ch] text-display text-ink">{homeServices.title}</h2>
          </Reveal>
          <ol className="mt-16 divide-y divide-border border-y border-border">
            {homeServices.items.map((service, index) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline"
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

      <section className="border-t border-border section-y">
        <Container>
          <p className="eyebrow">{homeIndustries.eyebrow}</p>
          <h2 className="mt-4 max-w-[16ch] text-display text-ink">{homeIndustries.title}</h2>
          <ul className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {homeIndustries.items.map((industry) => (
              <li key={industry.slug} className="bg-paper">
                <Link href={`/industries/${industry.slug}`} className="block p-8">
                  <h3 className="text-h4 text-ink">{industry.name}</h3>
                  <p className="mt-3 text-sm text-muted">{industry.hoverSolution}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-void text-white section-y">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-saffron">{homeDelivery.eyebrow}</p>
            <h2 className="mt-4 text-h1 text-white">{homeDelivery.title}</h2>
            <p className="mt-6 text-body-lg text-white/70">{homeDelivery.timezones}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/global-delivery"
                className="inline-flex items-center gap-2 text-sm font-semibold text-saffron"
              >
                Global delivery <ArrowRight className="size-4" />
              </Link>
              <Link href="/trust" className="text-sm font-semibold text-white/80">
                Trust center
              </Link>
              <Link href="/compare" className="text-sm font-semibold text-white/80">
                Compare options
              </Link>
            </div>
          </div>
          <ol className="lg:col-span-7">
            {homeDelivery.models.map((model, index) => (
              <li key={model.title} className="border-t border-white/15 py-6">
                <p className="font-mono text-xs text-saffron">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-h3 text-white">{model.title}</h3>
                <p className="mt-2 max-w-lg text-sm text-white/70">{model.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section-paper section-y">
        <Container>
          <p className="eyebrow">{homeProcess.eyebrow}</p>
          <h2 className="mt-4 max-w-[18ch] text-display text-ink">{homeProcess.title}</h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-5">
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
          <p className="eyebrow">{homeStack.eyebrow}</p>
          <h2 className="mt-4 text-h1 text-ink">{homeStack.title}</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-12">
            {homeStack.groups.map((group) => (
              <div key={group.label} className="md:col-span-4">
                <h3 className="text-sm font-semibold text-ink">{group.label}</h3>
                <ul className="mt-3 space-y-1">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-muted">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted">
            Careers: we hire builders who write clearly. Email interest to the number on WhatsApp with subject “Careers”.
          </p>
        </Container>
      </section>

      <section className="border-t border-border section-y">
        <Container>
          <p className="eyebrow">{homeInsights.eyebrow}</p>
          <h2 className="mt-4 max-w-[16ch] text-h1 text-ink">{homeInsights.title}</h2>
          <ul className="mt-12 divide-y divide-border border-y border-border">
            {homeInsights.items.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/insights/${article.slug}`}
                  className="flex flex-col gap-2 py-6 md:flex-row md:items-baseline md:justify-between"
                >
                  <span className="text-h4 text-ink">{article.h1}</span>
                  <span className="text-sm text-saffron">Read</span>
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
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span aria-hidden className="text-muted group-open:rotate-180">
                    ▾
                  </span>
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
              <WhatsAppCta
                intent="Homepage consultation form"
                variant="whatsapp"
                showSla
              />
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
