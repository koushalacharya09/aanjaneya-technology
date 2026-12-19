import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";

import { WhatsAppCta } from "@/components/conversion/whatsapp-cta";
import { NetworkLinks } from "@/components/sections/network-links";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cities } from "@/content/locations/cities";
import { jaipurServiceSlugs, rateTable } from "@/content/pricing";
import { priorityIndustries, services, site } from "@/content/site";
import { createMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  JsonLd,
  localBusinessSchema,
} from "@/lib/schema";

export const metadata = createMetadata({
  title: "Website & Software Development Company in Jaipur | Aanjaneya Technology",
  description:
    "Jaipur-headquartered software, website, SEO, AI & data engineering partner. Built for Jaipur businesses and global buyers with published INR/USD ranges and 15-minute IST WhatsApp response.",
  path: "/jaipur",
});

const jaipurCity = cities.find((c) => c.slug === "jaipur")!;

const faqs = [
  ...jaipurCity.faqs,
  {
    question: "What do website and software projects start at in Jaipur?",
    answer:
      "Focused business websites typically start from ₹80k–₹2.5L, CMS + SEO sites from ₹1.5L, and custom software or AI pilots are scoped in clear phases. See /estimate for indicative INR and USD bands.",
  },
  {
    question: "Do you only work with Jaipur clients?",
    answer:
      "Jaipur is our headquarters and primary local market, and we deliver across Delhi NCR, Bengaluru, Mumbai, Pune, and internationally for UK, EU, US, and Middle East clients.",
  },
] as const;

export default function JaipurHubPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Jaipur", path: "/jaipur" },
  ];
  const localServices = services.filter((s) =>
    (jaipurServiceSlugs as readonly string[]).includes(s.slug),
  );

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema(crumbs),
          faqSchema([...faqs]),
        ]}
      />

      {/* Jaipur Hero */}
      <section className="section-ink section-y">
        <Container className="relative z-10">
          <p className="eyebrow text-saffron">Jaipur Headquarters · Rajasthan</p>
          <h1 className="mt-4 max-w-4xl text-h1 text-white">
            Website, software & AI development company in Jaipur for businesses
            built to scale.
          </h1>
          <p className="mt-6 max-w-2xl text-body-lg text-white/75">
            {jaipurCity.h1} Senior engineering from Jaipur with weekly staging
            builds, transparent INR & USD starting ranges, and direct human
            WhatsApp support.
          </p>
          <div className="mt-8 flex flex-wrap items-start gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href="/audit">
                Get a free website audit
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <WhatsAppCta intent="Jaipur HQ hub" city="Jaipur" showSla />
          </div>
        </Container>
      </section>

      {/* Core Jaipur Services */}
      <section className="section-paper section-y">
        <Container>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Jaipur Capabilities</p>
              <h2 className="mt-3 text-h2 text-ink">
                Dedicated services built for Jaipur buyers
              </h2>
            </div>
            <Link
              href="/insights/website-development-cost-jaipur-2026"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-saffron hover:underline"
            >
              Read: Website development cost in Jaipur (2026)
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {localServices.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}/jaipur`}
                className="group flex flex-col justify-between rounded-lg border border-border bg-paper p-6 transition-all hover:-translate-y-0.5 hover:border-saffron/60"
              >
                <div>
                  <span className="font-mono text-xs text-saffron">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-h4 text-ink">
                    {service.name} in Jaipur
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.summary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-saffron group-hover:text-ink">
                  View Jaipur scope & pricing
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Deep Jaipur Market Note (merged cleanly — zero circular redirect) */}
      <section className="border-t border-border bg-paper section-y">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Local Context</p>
            <h2 className="mt-3 text-h2 text-ink">
              How Jaipur businesses buy, sell, and win online.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              From Johari Bazaar and Sanganer to Sitapura SEZ, VKI, C-Scheme,
              Malviya Nagar, and Vaishali Nagar, we build digital systems matched
              to how Rajasthan&apos;s real economy operates.
            </p>

            <div className="mt-8 rounded-lg border border-border p-5">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-saffron">
                <MapPin className="size-3.5" aria-hidden />
                Headquarters
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">{site.name}</p>
              <p className="mt-1 text-sm text-muted">{site.address}</p>
              <p className="mt-1 text-sm text-muted">{site.phoneDisplay}</p>
              <p className="mt-1 text-xs text-muted">{site.hoursDisplay}</p>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Key Jaipur sectors
              </p>
              <ul className="mt-3 space-y-2">
                {priorityIndustries.slice(0, 5).map((ind) => (
                  <li key={ind.slug}>
                    <Link
                      href={`/industries/${ind.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-saffron"
                    >
                      <CheckCircle2 className="size-3.5 text-saffron" aria-hidden />
                      {ind.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-8">
            {jaipurCity.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-muted"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>

      {/* Transparent Jaipur Commercials */}
      <section className="section-ink section-y">
        <Container className="relative z-10">
          <p className="eyebrow text-saffron">Indicative Jaipur Ranges</p>
          <h2 className="mt-3 text-h2 text-white">
            Published starting prices — no guesswork before a call.
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-white/70">
            {rateTable.currencyNote}
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {rateTable.models.map((model) => (
              <div
                key={model.id}
                className="rounded-lg border border-white/15 bg-white/[0.03] p-6"
              >
                <h3 className="text-h4 text-white">{model.name}</h3>
                <p className="mt-2 font-semibold text-saffron">{model.inr}</p>
                <p className="text-xs text-white/60">{model.usd}</p>
                <p className="mt-3 text-sm text-white/70">{model.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="primary" size="default">
              <Link href="/estimate">Open Cost Estimator</Link>
            </Button>
            <Button asChild variant="outlineDark" size="default">
              <Link href="/get-a-quote">Request Written Proposal</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Jaipur FAQ */}
      <section className="border-t border-border bg-paper section-y">
        <Container className="max-w-3xl">
          <p className="eyebrow">Jaipur FAQ</p>
          <h2 className="mt-3 text-h2 text-ink">
            Questions Jaipur business owners ask first
          </h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {faqs.map((faq) => (
              <details key={faq.question} className="py-1">
                <summary className="cursor-pointer list-none py-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {faq.question}
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>
      <NetworkLinks />
    </>
  );
}
