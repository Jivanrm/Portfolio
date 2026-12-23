import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/content/projects";
import { getProjectMedia } from "@/content/projects";
import { publicPath } from "@/lib/publicPath";

export function ProjectCard({ project }: { project: Project }) {
  const media = getProjectMedia(project.slug);
  const cover = media.images[0];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow)] transition duration-300 hover:-translate-y-0.5 hover:border-blue hover:shadow-[var(--shadow-lg)]"
    >
      <div
        className={`relative aspect-[16/10] overflow-hidden ${
          cover?.src.includes("schematic") ? "bg-white" : "bg-panel"
        }`}
      >
        {cover ? (
          <Image
            src={publicPath(cover.src)}
            alt={cover.alt}
            fill
            className={
              cover.src.includes("schematic")
                ? "object-contain"
                : "object-cover transition duration-500 group-hover:scale-[1.04]"
            }
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : null}
      </div>

      <div className="flex flex-1 flex-col border-t border-border p-5">
        <div className="panel-label">{project.categoryLabel}</div>
        <h3 className="display-font mt-1.5 text-xl font-bold tracking-wide text-navy transition group-hover:text-blue">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft line-clamp-3">
          {project.result}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-panel px-2 py-0.5 text-xs text-ink-soft"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 ? (
            <span className="rounded-md border border-border bg-panel px-2 py-0.5 text-xs text-muted">
              +{project.technologies.length - 3}
            </span>
          ) : null}
        </div>
        <div className="mt-5 text-sm font-semibold text-blue">Open project</div>
      </div>
    </Link>
  );
}
