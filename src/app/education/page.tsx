import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Bachelor of Science in Engineering, Computer Engineering, McNeese State University. Foundations in hardware, electronics, digital systems, and engineering practice.",
};

const foundations = [
  "Electrical and electronic circuit fundamentals",
  "Digital systems and logic hardware",
  "Microcontrollers and embedded programming",
  "Sensors, signals, and interfacing concepts",
  "C and Python for hardware and data",
  "System integration, testing, and troubleshooting",
];

export default function EducationPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        eyebrow="Education"
        title="B.S.E. Computer Engineering, May 2026"
        description="McNeese State University. Circuits, digital systems, microcontrollers, and the projects that used them."
      />

      <article className="mt-10 schematic-frame rounded-xl p-6 sm:p-8">
        <div className="panel-label">Degree</div>
        <h2 className="display-font mt-2 text-3xl font-bold text-navy">
          {site.university}
        </h2>
        <p className="mt-2 text-lg text-ink-soft">{site.degree}</p>
        <p className="mt-1 text-sm text-muted">Graduated {site.graduation}</p>

        <p className="mt-6 max-w-3xl text-ink-soft">
          Coursework was circuits, digital systems, microcontrollers, and programming. I used
          that on the motor-drive schematic, the senior-design scanner, the alarm, and the
          temperature and traffic labs.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-panel px-4 py-3">
            <div className="panel-label">Society</div>
            <p className="mt-1 text-sm font-medium text-navy">IEEE member</p>
          </div>
          <div className="rounded-lg border border-border bg-panel px-4 py-3">
            <div className="panel-label">Presentation</div>
            <p className="mt-1 text-sm font-medium text-navy">
              Project presenter, 13th LSU Engineering Convention, April 17, 2026
            </p>
          </div>
        </div>

        <div className="mt-8">
          <div className="panel-label">Coursework</div>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {foundations.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-border bg-panel px-3 py-2.5 text-sm text-ink-soft"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </article>

      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/projects">See applied projects</ButtonLink>
        <ButtonLink href="/about" variant="secondary">
          About me
        </ButtonLink>
      </div>
    </div>
  );
}
