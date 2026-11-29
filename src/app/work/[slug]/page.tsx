import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteImage } from "@/components/media/site-image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { site } from "@/content/site";
import { allWorkSlugs, getWorkProject } from "@/content/work";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allWorkSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getWorkProject(slug);
  if (!project) return {};
  return createMetadata({
    title: `${project.name} | Work | Aanjaneya Technology`,
    description: project.outcome,
    path: `/work/${project.slug}`,
  });
}

export default async function WorkProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getWorkProject(slug);
  if (!project) notFound();

  return (
    <>
      <section className="section-ink relative section-y">
        <Container className="relative z-10">
          <p className="eyebrow text-saffron">
            {project.label} · {project.category}
          </p>
          <h1 className="mt-4 max-w-3xl text-h1 text-white">{project.name}</h1>
          <p className="mt-5 max-w-2xl text-body-lg text-white/70">{project.outcome}</p>
          <div className="relative mt-10 aspect-[16/9] w-full max-w-4xl overflow-hidden border border-white/10">
            <SiteImage
              src={project.image.src}
              alt={project.image.alt}
              sizes="(max-width: 1024px) 100vw, 896px"
              className="absolute inset-0"
            />
            <span className="absolute left-3 top-3 rounded-sm bg-void/85 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-saffron">
              {project.imageNote}
            </span>
          </div>
        </Container>
      </section>

      <section className="section-paper section-y">
        <Container className="max-w-3xl space-y-12">
          <div>
            <SectionHeader eyebrow="Overview" title="What this project is" />
            <p className="mt-5 text-body-lg text-muted">{project.overview}</p>
          </div>
          <div>
            <h2 className="text-h3 text-ink dark:text-white">Problem</h2>
            <p className="mt-4 text-body-lg text-muted">{project.problem}</p>
          </div>
          <div>
            <h2 className="text-h3 text-ink dark:text-white">Approach</h2>
            <p className="mt-4 text-body-lg text-muted">{project.approach}</p>
          </div>
          <div>
            <h2 className="text-h3 text-ink dark:text-white">Tech stack</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-border px-3 py-1.5 text-sm text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-h3 text-ink dark:text-white">Screenshots</h2>
            <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden border border-border bg-void">
              <SiteImage
                src={project.image.src}
                alt={project.image.alt}
                sizes="(max-width: 768px) 100vw, 48rem"
                className="absolute inset-0 opacity-80"
              />
              <span className="absolute inset-x-0 bottom-0 bg-void/80 px-4 py-3 text-sm font-semibold text-saffron">
                {project.screenshotsNote}
              </span>
            </div>
          </div>
          <div>
            <h2 className="text-h3 text-ink dark:text-white">Outcome</h2>
            <p className="mt-4 text-body-lg text-muted">{project.outcomeDetail}</p>
          </div>
          <div className="flex flex-wrap gap-3 border-t border-border pt-8">
            <Button asChild variant="primary" size="lg">
              <Link href={site.primaryCta.href}>{site.primaryCta.label}</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/work">All work</Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
