import Link from "next/link";
import { notFound } from "next/navigation";

import { WhatsAppCta } from "@/components/conversion/whatsapp-cta";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { jaipurServiceSlugs } from "@/content/pricing";
import { getService } from "@/content/services";
import { keywordMap } from "@/content/seo/keyword-map";
import { site } from "@/content/site";
import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema, JsonLd, serviceSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return jaipurServiceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (!(jaipurServiceSlugs as readonly string[]).includes(slug)) return {};
  const service = getService(slug);
  if (!service) return {};
  const keyword =
    keywordMap.servicesBySlug[slug as keyof typeof keywordMap.servicesBySlug] ??
    service.name;
  return createMetadata({
    title: `${service.name} in Jaipur | ${site.name}`,
    description: `${service.summary} Delivered from Jaipur HQ with WhatsApp-first follow-up. Keyword focus: ${keyword}.`,
    path: `/services/${slug}/jaipur`,
  });
}

export default async function ServiceJaipurPage({ params }: Props) {
  const { slug } = await params;
  if (!(jaipurServiceSlugs as readonly string[]).includes(slug)) notFound();
  const service = getService(slug);
  if (!service) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Jaipur", path: "/jaipur" },
    { name: service.name, path: `/services/${slug}/jaipur` },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          serviceSchema({
            name: `${service.name} in Jaipur`,
            description: service.summary,
            path: `/services/${slug}/jaipur`,
          }),
        ]}
      />
      <section className="section-ink section-y">
        <Container>
          <p className="eyebrow text-saffron">Jaipur</p>
          <h1 className="mt-4 max-w-3xl text-h1 text-white">
            {service.name} in Jaipur
          </h1>
          <p className="mt-5 max-w-2xl text-body-lg text-white/70">{service.heroSub}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="primary" size="lg">
              <Link href="/audit">Get a free AI website audit</Link>
            </Button>
            <WhatsAppCta intent={service.name} service={service.name} city="Jaipur" />
            <Button asChild variant="outlineDark" size="lg">
              <Link href={`/services/${slug}`}>National / global page</Link>
            </Button>
          </div>
        </Container>
      </section>
      <section className="section-paper section-y">
        <Container className="max-w-3xl space-y-4">
          <p className="text-body-lg text-muted">
            This Jaipur page is for local search intent. Delivery still follows our global
            models when you sell outside the city. See{" "}
            <Link href="/estimate" className="underline">
              starting price bands
            </Link>{" "}
            and{" "}
            <Link href="/locations/jaipur" className="underline">
              the long-form Jaipur market note
            </Link>
            .
          </p>
          <ul className="space-y-2">
            {service.deliverables.items.map((item) => (
              <li key={item.name} className="border border-border p-4">
                <p className="font-semibold text-ink">{item.name}</p>
                <p className="mt-1 text-sm text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
