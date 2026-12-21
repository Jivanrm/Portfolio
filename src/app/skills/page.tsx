import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { courseworkTools, skillGroups } from "@/content/skills";

export const metadata: Metadata = {
  title: "Engineering Skills",
  description:
    "Skills Jivan R Mainali can point to in a project: electrical design, embedded hardware, instrumentation, software, and control logic.",
};

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        eyebrow="Skills"
        title="Skills"
        description="Tools and hardware, with the project where I used each one."
      />

      <div className="mt-10 space-y-6">
        {skillGroups.map((group) => (
          <section key={group.id} id={group.id} className="schematic-frame rounded-xl p-5 sm:p-6">
            <h2 className="display-font text-2xl font-bold tracking-wide text-navy">
              {group.title}
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-ink-soft sm:text-base">{group.description}</p>
            <ul className="mt-5 divide-y divide-border border-y border-border">
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="grid gap-1 py-3 sm:grid-cols-[1.4fr_1fr] sm:items-baseline sm:gap-6"
                >
                  <span className="text-sm font-semibold text-navy sm:text-base">{skill.name}</span>
                  <span className="text-sm text-muted">{skill.where}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="mt-8 rounded-xl border border-dashed border-border bg-panel px-5 py-5 sm:px-6">
        <h2 className="display-font text-xl font-bold text-navy">Other tools</h2>
        <p className="mt-2 max-w-3xl text-sm text-ink-soft">
          Simulation and programming tools from coursework. They show up in the{" "}
          <Link href="/projects" className="font-semibold text-blue hover:underline">
            projects
          </Link>
          .
        </p>
        <p className="mt-4 text-sm leading-relaxed text-ink">{courseworkTools.join(" · ")}</p>
      </section>
    </div>
  );
}
