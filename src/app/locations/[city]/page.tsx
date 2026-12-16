import Link from "next/link";
import { notFound } from "next/navigation";

import { NetworkLinks } from "@/components/sections/network-links";
import { Container } from "@/components/ui/container";
import { cities, getCity } from "@/content/locations/cities";
import { keywordMap } from "@/content/seo/keyword-map";
import { site } from "@/content/site";
import { createMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, JsonLd } from "@/lib/schema";

type Props = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { city: slug } = await params;
  const city = getCity(slug);
  const seo = keywordMap.cities[slug as keyof typeof keywordMap.cities];
  if (!city || !seo) return {};
  return createMetadata({
    title: seo.title,
    description: seo.description,
    path: `/locations/${city.slug}`,
  });
}

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params;
  const city = getCity(slug);
  const seo = keywordMap.cities[slug as keyof typeof keywordMap.cities];
  if (!city || !seo) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
    { name: city.name, path: `/locations/${city.slug}` },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(city.faqs)]} />
      <section className="section-ink section-y">
        <Container>
          <p className="eyebrow text-saffron">{seo.primary}</p>
          <h1 className="mt-5 max-w-4xl text-display text-white">{city.h1}</h1>
        </Container>
      </section>
      <section className="section-paper section-y">
        <Container className="max-w-3xl space-y-6">
          {city.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="text-body-lg text-muted">
              {paragraph}
            </p>
          ))}
        </Container>
        <Container className="mt-12">
          <h2 className="text-h3 text-ink">Relevant work</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {city.industries.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex border border-border px-4 py-2 text-sm text-ink hover:border-saffron"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/global-delivery"
                className="inline-flex border border-border px-4 py-2 text-sm text-ink hover:border-saffron"
              >
                Global delivery
              </Link>
            </li>
          </ul>
        </Container>
      </section>
      <section className="border-t border-border section-y">
        <Container className="max-w-3xl">
          <h2 className="text-h2 text-ink">Questions from {city.name}</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {city.faqs.map((faq) => (
              <details key={faq.question} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {faq.question}
                </summary>
                <p className="pb-5 text-sm text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
          <Link href={site.primaryCta.href} className="mt-8 inline-flex text-sm font-semibold text-saffron">
            {site.primaryCta.label}
          </Link>
        </Container>
      </section>
      <NetworkLinks />
    </>
  );
}
