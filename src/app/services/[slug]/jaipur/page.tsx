import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { WhatsAppCta } from "@/components/conversion/whatsapp-cta";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  jaipurServices,
  type JaipurServiceSlug,
} from "@/content/jaipur-services";
import { jaipurServiceSlugs } from "@/content/pricing";
import { getService } from "@/content/services";
import { createMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  JsonLd,
  serviceSchema,
} from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return jaipurServiceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (!(jaipurServiceSlugs as readonly string[]).includes(slug)) return {};
  const local = jaipurServices[slug as JaipurServiceSlug];
  if (!local) return {};
  return createMetadata({
    title: local.metaTitle,
    description: local.metaDescription,
    path: `/services/${slug}/jaipur`,
  });
}

export default async function ServiceJaipurPage({ params }: Props) {
  const { slug } = await params;
  if (!(jaipurServiceSlugs as readonly string[]).includes(slug)) notFound();
  const service = getService(slug);
  const local = jaipurServices[slug as JaipurServiceSlug];
  if (!service || !local) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Jaipur", path: "/jaipur" },
    { name: `${service.name} in Jaipur`, path: `/services/${slug}/jaipur` },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          serviceSchema({
            name: `${service.name} in Jaipur`,
            description: local.metaDescription,
            path: `/services/${slug}/jaipur`,
          }),
          faqSchema(local.faqs),
        ]}
      />

      <section className="section-ink section-y">
        <Container className="relative z-10">
          <p className="eyebrow text-saffron">{local.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-h1 text-white">{local.h1}</h1>
          <p className="mt-5 max-w-2xl text-body-lg text-white/75">
            {local.heroSub}
          </p>
          <div className="mt-8 flex flex-wrap items-start gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href="/audit">
                Get a free website audit
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <WhatsAppCta
              intent={`${service.name} (Jaipur)`}
              service={service.name}
              city="Jaipur"
              showSla
            />
            <Button asChild variant="outlineDark" size="lg">
              <Link href={`/services/${slug}`}>Full capability overview</Link>
            </Button>
          </div>
        </Container>
      </section>

      <section className="section-paper section-y">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <p className="eyebrow">Built for Jaipur</p>
            <h2 className="text-h2 text-ink">
              How we deliver {service.name.toLowerCase()} from Jaipur
            </h2>
            {local.localContext.map((paragraph, index) => (
              <p key={index} className="text-base leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}

            <div className="pt-4">
              <h3 className="text-h4 text-ink">Jaipur sectors we focus on</h3>
              <ul className="mt-4 space-y-2.5">
                {local.sectors.map((sector) => (
                  <li
                    key={sector}
                    className="flex items-start gap-2.5 text-sm text-muted"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-saffron"
                      aria-hidden
                    />
                    <span>{sector}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <p className="eyebrow">Typical Scopes & Ranges</p>
            {local.typicalScopes.map((scope) => (
              <div
                key={scope.title}
                className="rounded-lg border border-border bg-paper p-6"
              >
                <h3 className="text-h4 text-ink">{scope.title}</h3>
                <p className="mt-1.5 text-sm font-semibold text-saffron">
                  {scope.band}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {scope.detail}
                </p>
              </div>
            ))}
            <div className="rounded-lg border border-border bg-surface-elevated/40 p-5 text-xs text-muted">
              Indicative bands only. Run our{" "}
              <Link href="/estimate" className="font-semibold text-saffron underline">
                Cost Estimator
              </Link>{" "}
              or read the{" "}
              <Link
                href="/insights/website-development-cost-jaipur-2026"
                className="font-semibold text-saffron underline"
              >
                Jaipur 2026 cost guide
              </Link>
              .
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-paper section-y">
        <Container>
          <p className="eyebrow">Deliverables</p>
          <h2 className="mt-3 text-h2 text-ink">What is included</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.items.map((item) => (
              <li key={item.name} className="rounded-lg border border-border p-5">
                <p className="font-semibold text-ink">{item.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-border bg-paper section-y">
        <Container className="max-w-3xl">
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-3 text-h2 text-ink">
            Common questions in Jaipur
          </h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {local.faqs.map((faq) => (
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
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/jaipur"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-saffron hover:underline"
            >
              Back to Jaipur Headquarters Hub
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
