import Link from "next/link";
import { notFound } from "next/navigation";

import { NetworkLinks } from "@/components/sections/network-links";
import { Container } from "@/components/ui/container";
import { getInsight, insights } from "@/content/insights/articles";
import { keywordMap } from "@/content/seo/keyword-map";
import { createMetadata } from "@/lib/seo";
import { articleSchema, breadcrumbSchema, JsonLd } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = getInsight(slug);
  const seo = keywordMap.insightsBySlug[slug as keyof typeof keywordMap.insightsBySlug];
  if (!article || !seo) return {};
  return createMetadata({
    title: seo.title,
    description: seo.description,
    path: `/insights/${article.slug}`,
  });
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const article = getInsight(slug);
  const seo = keywordMap.insightsBySlug[slug as keyof typeof keywordMap.insightsBySlug];
  if (!article || !seo) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Insights", path: "/insights" },
    { name: article.h1, path: `/insights/${article.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          articleSchema({
            title: article.h1,
            description: seo.description,
            path: `/insights/${article.slug}`,
            datePublished: article.date,
          }),
        ]}
      />
      <article>
        <header className="section-ink section-y">
          <Container className="max-w-3xl">
            <p className="eyebrow text-saffron">{seo.primary}</p>
            <h1 className="mt-5 text-display text-white">{article.h1}</h1>
            <p className="mt-6 font-mono text-xs text-white/50">{article.date}</p>
          </Container>
        </header>
        <div className="section-paper section-y">
          <Container className="max-w-3xl space-y-6">
            {article.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-body-lg text-muted">
                {paragraph}
              </p>
            ))}
            <p className="border-t border-border pt-8 text-sm text-ink">
              Related:{" "}
              <Link href="/global-delivery" className="underline">
                Global delivery
              </Link>
              {" · "}
              <Link href="/services" className="underline">
                Services
              </Link>
              {" · "}
              <Link href="/locations/jaipur" className="underline">
                Jaipur
              </Link>
              {" · "}
              <Link href="/get-a-quote" className="underline">
                Request a proposal
              </Link>
            </p>
          </Container>
        </div>
      </article>
      <NetworkLinks />
    </>
  );
}
