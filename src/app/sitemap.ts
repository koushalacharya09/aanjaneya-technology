import type { MetadataRoute } from "next";

import { insights } from "@/content/insights/articles";
import { cities } from "@/content/locations/cities";
import { jaipurServiceSlugs } from "@/content/pricing";
import { allServices } from "@/content/services";
import { priorityIndustries } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/industries",
    "/insights",
    "/global-delivery",
    "/locations",
    "/jaipur",
    "/offshore-development",
    "/white-label-development",
    "/trust",
    "/compare",
    "/work",
    "/audit",
    "/estimate",
    "/contact",
    "/get-a-quote",
    "/privacy-policy",
    "/terms",
  ];

  const now = new Date();

  return [
    ...staticRoutes.map((path) => ({
      url: absoluteUrl(path || "/"),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : path === "/jaipur" || path === "/audit" ? 0.9 : 0.7,
    })),
    ...allServices.map((service) => ({
      url: absoluteUrl(`/services/${service.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...jaipurServiceSlugs.map((slug) => ({
      url: absoluteUrl(`/services/${slug}/jaipur`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...priorityIndustries.map((industry) => ({
      url: absoluteUrl(`/industries/${industry.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...cities
      .filter((city) => city.slug !== "jaipur")
      .map((city) => ({
        url: absoluteUrl(`/locations/${city.slug}`),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ...insights.map((article) => ({
      url: absoluteUrl(`/insights/${article.slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
