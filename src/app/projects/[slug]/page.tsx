import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/Button";
import { MediaGallery, hasProjectMedia } from "@/components/MediaGallery";
import { ProjectDiagram } from "@/components/diagrams/PcbWorkflowDiagram";
import {
  getPrimaryProjects,
  getProject,
  getProjectMedia,
  projects,
} from "@/content/projects";
import { publicPath } from "@/lib/publicPath";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const media = getProjectMedia(project.slug);
  const images = [...media.images];
  const cover = images[0];
  const galleryImages = images.slice(1);
  const related = getPrimaryProjects()
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  return (
    <div>
      {cover ? (
        <div
          className={`relative h-[42vw] min-h-[240px] max-h-[520px] ${
            cover.src.includes("schematic") ? "bg-white" : "bg-[#0c1613]"
          }`}
        >
          <Image
            src={publicPath(cover.src)}
            alt={cover.alt}
            fill
            priority
            className={cover.src.includes("schematic") ? "object-contain" : "object-cover"}
            sizes="100vw"
          />
          {cover.src.includes("schematic") ? null : (
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c1613] via-transparent to-transparent" />
          )}
        </div>
      ) : null}

    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-6">
        <Link href="/projects" className="text-sm font-medium text-blue hover:underline">
          Back to all projects
        </Link>
      </div>

      <header className="border-b border-border pb-8">
        <div className="title-block sm:grid-cols-3">
          <div>
            <div className="panel-label">Sheet</div>
            <div className="mt-1 font-mono text-sm font-medium text-navy">{project.sheet}</div>
          </div>
          <div>
            <div className="panel-label">Discipline</div>
            <div className="mt-1 text-sm font-medium text-navy">{project.categoryLabel}</div>
          </div>
          <div>
            <div className="panel-label">Period</div>
            <div className="mt-1 text-sm font-medium text-navy">{project.period}</div>
          </div>
        </div>
        <h1 className="display-font mt-6 text-3xl font-bold tracking-wide text-navy sm:text-4xl lg:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-3xl text-lg text-ink-soft">{project.subtitle}</p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink">
          {project.result}
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{project.context}</p>
        {cover?.caption ? (
          <p className="mt-2 max-w-3xl text-sm text-muted">{cover.caption}</p>
        ) : null}

        <table className="spec-table">
          <tbody>
            {project.facts.map((fact) => (
              <tr key={fact.label}>
                <th scope="row">{fact.label}</th>
                <td className="text-sm font-medium text-navy">{fact.value}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border border-border bg-surface px-2.5 py-1 text-xs text-ink-soft"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      <div className="mt-10 space-y-10">
        {hasProjectMedia(galleryImages, [...media.videos]) ? (
          <section>
            <div className="panel-label mb-3">Build record</div>
            <MediaGallery images={galleryImages} videos={[...media.videos]} />
          </section>
        ) : null}

        {project.diagram ? <ProjectDiagram type={project.diagram} /> : null}

        <div className="mx-auto max-w-3xl space-y-10">
          {project.sections.map((section) => (
            <section key={section.title}>
              <h2 className="display-font text-2xl font-bold tracking-wide text-navy">
                {section.title}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-soft">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 ? (
                <ul className="mt-4 space-y-2 border-l-2 border-blue-soft pl-4 text-sm leading-relaxed text-ink-soft">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>

      <div className="mt-12 flex flex-wrap gap-3 border-t border-border pt-8">
        <ButtonLink href="/projects">Back to projects</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          Contact about this work
        </ButtonLink>
      </div>

      {related.length > 0 ? (
        <section className="mt-14">
          <div className="panel-label">Related projects</div>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/projects/${item.slug}`}
                  className="block rounded-lg border border-border bg-surface p-4 transition hover:border-blue"
                >
                  <div className="text-xs text-muted">{item.categoryLabel}</div>
                  <div className="display-font mt-1 font-semibold text-navy">
                    {item.title}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
    </div>
  );
}
