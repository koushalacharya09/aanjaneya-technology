import Link from "next/link";

import { Container } from "@/components/ui/container";
import { insights } from "@/content/insights/articles";
import { keywordMap } from "@/content/seo/keyword-map";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: keywordMap.insights.title,
  description: keywordMap.insights.description,
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <section className="section-ink section-y">
      <Container>
        <p className="eyebrow text-saffron">Insights</p>
        <h1 className="mt-4 max-w-4xl text-display text-white">
          Writing for people who buy software, not slogans.
        </h1>
        <ul className="mt-14 divide-y divide-white/15 border-y border-white/15">
          {insights.map((article) => (
            <li key={article.slug}>
              <Link href={`/insights/${article.slug}`} className="block py-7">
                <p className="font-mono text-xs text-saffron">{article.date}</p>
                <h2 className="mt-2 text-h3 text-white">{article.h1}</h2>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
