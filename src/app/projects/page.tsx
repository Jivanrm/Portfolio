import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { getPrimaryProjects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Engineering Projects",
  description:
    "Project write-ups by Jivan R Mainali: motor-drive schematics, a senior-design 3D scanner, sensor hardware, and control logic.",
};

export default function ProjectsPage() {
  const primary = getPrimaryProjects();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        eyebrow="Projects"
        title="Projects"
        description="Motor-drive schematic, 3D scanner, smoke and flame alarm, and two Allen-Bradley labs."
      />

      <section className="mt-10">
        <div className="panel-label">Five projects</div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          {primary.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
