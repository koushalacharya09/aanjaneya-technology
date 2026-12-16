import Link from "next/link";

import { Container } from "@/components/ui/container";
import { cities } from "@/content/locations/cities";
import { keywordMap } from "@/content/seo/keyword-map";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: keywordMap.locations.title,
  description: keywordMap.locations.description,
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <section className="section-ink section-y">
      <Container>
        <p className="eyebrow text-saffron">Locations</p>
        <h1 className="mt-4 max-w-4xl text-display text-white">
          Jaipur headquarters. Metro delivery without a second office.
        </h1>
        <ul className="mt-14 divide-y divide-white/15 border-y border-white/15">
          {cities.map((city) => (
            <li key={city.slug}>
              <Link
                href={`/locations/${city.slug}`}
                className="flex items-baseline justify-between gap-6 py-6"
              >
                <span className="text-h3 text-white">{city.name}</span>
                <span className="text-sm text-saffron">
                  {keywordMap.cities[city.slug as keyof typeof keywordMap.cities].primary}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
