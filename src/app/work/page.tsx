import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SiteImage } from "@/components/media/site-image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { media } from "@/content/media";
import { keywordMap } from "@/content/seo/keyword-map";
import { site } from "@/content/site";
import { workProjects } from "@/content/work";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: keywordMap.work.title,
  description: keywordMap.work.description,
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <section className="relative isolate min-h-[70svh] overflow-hidden bg-void text-white">
        <SiteImage
          src={media.final.src}
          alt={media.final.alt}
          priority
          overlay="ink-left"
          sizes="100vw"
          className="absolute inset-0"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/50" />
        <Container className="relative z-10 flex min-h-[70svh] flex-col justify-end pb-16 pt-[calc(var(--header-height)+3rem)]">
          <p className="eyebrow text-saffron">Work · Portfolio</p>
          <h1 className="mt-4 max-w-3xl text-h1 text-white">
            Selected projects from our practice.
          </h1>
          <p className="mt-5 max-w-2xl text-body-lg text-white/70">
            Own ventures, internal builds, and client work—clearly labelled. Mockups
            and measured outcomes marked [PLACEHOLDER] until assets are ready.
          </p>
          <div className="mt-10">
            <Button asChild variant="primary" size="lg">
              <Link href={site.primaryCta.href}>{site.primaryCta.label}</Link>
            </Button>
          </div>
        </Container>
      </section>

      <section className="section-paper section-y">
        <Container>
          <SectionHeader
            eyebrow="Portfolio"
            title="Projects we can name today"
            description="Each card links to a full case page with overview, problem, approach, stack, and next-step CTA."
          />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {workProjects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/work/${project.slug}`}
                  className="group flex h-full flex-col overflow-hidden border border-border transition-colors hover:border-saffron/40"
                >
                  <div className="relative aspect-[16/10] w-full bg-void">
                    <SiteImage
                      src={project.image.src}
                      alt={project.image.alt}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-sm bg-void/85 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-saffron">
                      {project.imageNote}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-caption font-semibold uppercase tracking-[0.16em] text-saffron">
                      {project.label} · {project.category}
                    </p>
                    <h2 className="mt-2 text-h4 text-ink dark:text-white">{project.name}</h2>
                    <p className="mt-3 flex-1 text-sm text-muted">{project.outcome}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-saffron">
                      View project <ArrowRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-14 flex flex-wrap gap-3">
            <Button asChild variant="secondary" size="lg">
              <Link href="/industries">Browse industries</Link>
            </Button>
            <Button asChild variant="primary" size="lg">
              <Link href={site.primaryCta.href}>{site.primaryCta.label}</Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
