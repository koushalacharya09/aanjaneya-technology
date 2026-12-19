import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";

import { WhatsAppCta } from "@/components/conversion/whatsapp-cta";
import { LeadForm } from "@/components/forms/lead-form";
import { AiToolCards } from "@/components/home/ai-tool-cards";
import { HeroAuditBar } from "@/components/home/hero-audit-bar";
import { KineticHeadline } from "@/components/motion/kinetic-text";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  homeAiTools,
  homeBuyers,
  homeContact,
  homeCorridor,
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

      {/* Flagship Hero — video-ready backdrop container */}
      <section className="relative isolate flex min-h-[92svh] items-center overflow-hidden bg-void text-white">
        {/* Future hero backdrop video mounts inside this layer */}
        <div
          id="hero-backdrop-slot"
          className="pointer-events-none absolute inset-0 -z-10"
          aria-hidden
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(245,158,11,0.16),transparent_58%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(59,130,246,0.08),transparent_55%)]" />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/50 to-void/70" />
        </div>

        <Container className="relative z-10 py-28 pt-[calc(var(--header-height)+4.5rem)] lg:py-32 lg:pt-[calc(var(--header-height)+5.5rem)]">
          <div className="max-w-4xl">
            <p className="eyebrow text-saffron">{homeHero.eyebrow}</p>
            <div className="mt-6">
              <KineticHeadline text={homeHero.headline} className="text-white" />
            </div>
            <p className="mt-7 max-w-2xl text-body-lg text-white/75">
              {homeHero.sub}
            </p>

            <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-start">
              <HeroAuditBar />
              <div className="shrink-0">
                <WhatsAppCta intent="Homepage hero" label="Chat on WhatsApp" />
              </div>
            </div>

            <ul className="mt-10 grid gap-3 border-t border-white/10 pt-6 text-xs text-white/65 sm:grid-cols-3">
              {homeHero.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-saffron" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Core Stack Strip */}
      <section className="border-b border-border bg-paper py-6">
        <Container className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            {homeTools.eyebrow}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {homeTools.items.map((tool) => (
              <li key={tool} className="text-sm font-medium text-ink/85">
                {tool}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Live Utility Tools */}
      <section className="section-paper section-y scroll-mt-24" id="assistant-open">
        <Container>
          <Reveal>
            <p className="eyebrow">{homeAiTools.eyebrow}</p>
            <h2 className="mt-4 max-w-2xl text-h1 text-ink">{homeAiTools.title}</h2>
            <p className="mt-4 max-w-2xl text-body-lg text-muted">{homeAiTools.sub}</p>
          </Reveal>
          <AiToolCards />
        </Container>
      </section>

      {/* Six Capabilities */}
      <section className="border-t border-border bg-paper section-y">
        <Container>
          <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">{homeServices.eyebrow}</p>
              <h2 className="mt-4 max-w-2xl text-h1 text-ink">{homeServices.title}</h2>
            </div>
            <p className="max-w-md text-sm text-muted">{homeServices.sub}</p>
          </Reveal>

          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {homeServices.items.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-lg border border-border bg-paper p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-saffron/60"
              >
                <div>
                  <span className="font-mono text-xs text-saffron">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-h3 text-ink">{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.summary}
                  </p>
                  <ul className="mt-5 space-y-1.5 border-t border-border pt-4">
                    {service.deliverables.map((item) => (
                      <li key={item} className="text-xs text-muted">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron group-hover:text-ink">
                  Explore capability
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Reference System Blueprints */}
      <section className="border-t border-border bg-paper section-y">
        <Container>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">{homeProof.eyebrow}</p>
              <h2 className="mt-4 max-w-2xl text-h1 text-ink">{homeProof.title}</h2>
            </div>
            <p className="max-w-md text-sm text-muted">{homeProof.sub}</p>
          </div>

          <div className="mt-14 space-y-6">
            {homeProof.items.map((study) => (
              <article
                key={study.slug}
                className="rounded-lg border border-border bg-paper p-7 md:p-9"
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

                <h3 className="mt-4 text-h2 text-ink">{study.title}</h3>

                <div className="mt-6 grid gap-6 lg:grid-cols-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                      The bottleneck
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {study.problem}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                      What we build
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {study.approach}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                      Operational result
                    </p>
                    <ul className="mt-2 space-y-2">
                      {study.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2 text-sm text-muted"
                        >
                          <CheckCircle2
                            className="mt-0.5 size-4 shrink-0 text-saffron"
                            aria-hidden
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted">
                  <span>Stack: {study.stack.join(" · ")}</span>
                  <span>{study.note}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-saffron hover:underline"
            >
              View all system blueprints
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Jaipur HQ -> India Metros -> Global Delivery Corridor */}
      <section className="section-ink section-y">
        <Container className="relative z-10">
          <div className="max-w-2xl">
            <p className="eyebrow text-saffron">{homeCorridor.eyebrow}</p>
            <h2 className="mt-4 text-h1 text-white">{homeCorridor.title}</h2>
            <p className="mt-4 text-body-lg text-white/70">{homeCorridor.sub}</p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {homeCorridor.hubs.map((hub) => (
              <Link
                key={hub.label}
                href={hub.href}
                className="group rounded-lg border border-white/12 bg-white/[0.03] p-7 transition-colors hover:border-saffron/60"
              >
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-saffron">
                  <MapPin className="size-3.5" aria-hidden />
                  {hub.label}
                </p>
                <p className="mt-3 text-base font-medium leading-relaxed text-white">
                  {hub.cities}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-white/70 group-hover:text-saffron">
                  Explore hub
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-14 border-t border-white/10 pt-12">
            <p className="eyebrow text-saffron">{homeBuyers.eyebrow}</p>
            <h3 className="mt-3 text-h2 text-white">{homeBuyers.title}</h3>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {homeBuyers.items.map((mode) => (
                <article
                  key={mode.id}
                  className="flex flex-col justify-between rounded-lg border border-white/12 bg-white/[0.02] p-7"
                >
                  <div>
                    <h4 className="text-h4 text-white">{mode.title}</h4>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      {mode.description}
                    </p>
                  </div>
                  <Link
                    href={mode.href}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron hover:underline"
                  >
                    See delivery terms
                    <ArrowRight className="size-3.5" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Industries + Process */}
      <section className="border-t border-border bg-paper section-y">
        <Container>
          <p className="eyebrow">{homeIndustries.eyebrow}</p>
          <h2 className="mt-4 text-h1 text-ink">{homeIndustries.title}</h2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {homeIndustries.items.map((industry) => (
              <li key={industry.slug}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="flex h-full flex-col justify-between rounded-lg border border-border bg-paper p-5 transition-colors hover:border-saffron/60"
                >
                  <span className="text-sm font-semibold text-ink">{industry.name}</span>
                  <span className="mt-3 text-xs leading-relaxed text-muted">
                    {industry.hoverSolution}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-20 border-t border-border pt-16">
            <p className="eyebrow">{homeProcess.eyebrow}</p>
            <h2 className="mt-4 text-h1 text-ink">{homeProcess.title}</h2>
            <p className="mt-3 max-w-2xl text-sm text-muted">{homeProcess.sub}</p>
            <ol className="mt-12 grid gap-6 md:grid-cols-4">
              {homeProcess.steps.map((step) => (
                <li key={step.number} className="rounded-lg border border-border p-6">
                  <p className="font-mono text-sm text-saffron">{step.number}</p>
                  <h3 className="mt-3 text-h4 text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Transparent Commercials & Data Governance */}
      <section className="bg-void text-white section-y">
        <Container>
          <p className="eyebrow text-saffron">{homeEngagement.eyebrow}</p>
          <h2 className="mt-4 text-h1 text-white">{homeEngagement.title}</h2>
          <p className="mt-3 max-w-2xl text-sm text-white/65">{homeEngagement.note}</p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {homeEngagement.models.map((model) => (
              <article
                key={model.id}
                className="rounded-lg border border-white/15 bg-white/[0.03] p-7"
              >
                <h3 className="text-h3 text-white">{model.name}</h3>
                <p className="mt-3 text-base font-semibold text-saffron">
                  {model.inr}
                </p>
                <p className="mt-0.5 text-xs text-white/60">{model.usd}</p>
                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  {model.note}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm">
            <Button asChild variant="primary" size="default">
              <Link href="/estimate">
                Open Cost Estimator
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Link href="/jaipur" className="font-medium text-white/80 hover:text-saffron">
              Jaipur HQ Hub
            </Link>
            <Link href="/white-label-development" className="font-medium text-white/80 hover:text-saffron">
              White-Label Partnerships
            </Link>
            <Link href="/trust" className="font-medium text-white/80 hover:text-saffron">
              NDA, IP & Trust Center
            </Link>
          </div>

          <div className="mt-16 rounded-lg border border-white/10 bg-white/[0.02] p-7 md:p-9">
            <div className="flex items-center gap-2.5 text-saffron">
              <ShieldCheck className="size-5" aria-hidden />
              <h3 className="text-h3 text-white">{homeData.title}</h3>
            </div>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {homeData.items.map((item) => (
                <li key={item} className="text-sm leading-relaxed text-white/70">
                  • {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Practical Guides & FAQ */}
      <section className="border-t border-border bg-paper section-y">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow">{homeInsights.eyebrow}</p>
            <h2 className="mt-4 text-h2 text-ink">{homeInsights.title}</h2>
            <ul className="mt-8 divide-y divide-border border-y border-border">
              {homeInsights.items.map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <span className="text-base font-semibold text-ink group-hover:text-saffron">
                      {article.h1}
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-muted group-hover:text-saffron" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/insights"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron hover:underline"
            >
              Read all guides
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <p className="eyebrow">{homeFaq.eyebrow}</p>
            <h2 className="mt-4 text-h2 text-ink">{homeFaq.title}</h2>
            <div className="mt-8 divide-y divide-border border-y border-border">
              {homeFaq.items.map((item) => (
                <details key={item.question} className="group py-1">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {item.question}
                  </summary>
                  <p className="pb-5 text-sm leading-relaxed text-muted">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Final Conversion Band */}
      <section className="border-t border-white/10 bg-void text-white section-y">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-saffron">{homeContact.eyebrow}</p>
            <h2 className="mt-4 text-h1 text-white">{homeContact.title}</h2>
            <p className="mt-5 text-body-lg text-white/70">
              {homeContact.description}
            </p>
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
