export type WorkLabel = "Own venture" | "Internal" | "Client";

export type WorkProject = {
  slug: string;
  name: string;
  label: WorkLabel;
  category: string;
  outcome: string;
  overview: string;
  problem: string;
  approach: string;
  techStack: string[];
  image: { src: string; alt: string };
  imageNote: string;
  screenshotsNote: string;
  outcomeDetail: string;
};

/** Published only when a client approves a named case study. */
export const workProjects: WorkProject[] = [];

export function getWorkProject(slug: string) {
  return workProjects.find((p) => p.slug === slug);
}

export function allWorkSlugs() {
  return workProjects.map((p) => p.slug);
}
