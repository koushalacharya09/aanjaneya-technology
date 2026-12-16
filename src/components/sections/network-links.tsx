import Link from "next/link";

import { Container } from "@/components/ui/container";
import { insights } from "@/content/insights/articles";
import { cities } from "@/content/locations/cities";
import { services } from "@/content/site";

export function NetworkLinks() {
  return (
    <section className="border-t border-border section-y">
      <Container className="grid gap-12 md:grid-cols-3">
        <div>
          <h2 className="text-eyebrow text-saffron">Services</h2>
          <ul className="mt-4 space-y-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-sm text-ink hover:text-saffron-deep"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-eyebrow text-saffron">Cities</h2>
          <ul className="mt-4 space-y-2">
            {cities.map((city) => (
              <li key={city.slug}>
                <Link
                  href={`/locations/${city.slug}`}
                  className="text-sm text-ink hover:text-saffron-deep"
                >
                  {city.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-eyebrow text-saffron">Insights</h2>
          <ul className="mt-4 space-y-2">
            {insights.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/insights/${article.slug}`}
                  className="text-sm text-ink hover:text-saffron-deep"
                >
                  {article.h1}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/global-delivery"
                className="text-sm font-semibold text-ink hover:text-saffron-deep"
              >
                Global delivery
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
