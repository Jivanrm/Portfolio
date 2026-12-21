import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Jivan R Mainali, a computer engineering graduate working in electrical design, embedded hardware, instrumentation, and control systems.",
};

const foundations = [
  {
    title: "Electrical design",
    text: "KiCad and Eagle schematics for a dual DRV8825 drive, a 74HC595, regulators, and separate logic and motor returns. Checked in Multisim and LTspice.",
  },
  {
    title: "Embedded hardware",
    text: "Arduino MKR firmware for the alarm. Raspberry Pi, motor drivers, and the mesh pipeline on the senior-design scanner.",
  },
  {
    title: "Instrumentation",
    text: "Infrared temperature into a controller, smoke and flame modules on the bench, and a VL53L4CD on a moving axis.",
  },
  {
    title: "Control systems",
    text: "A ControlLogix temperature loop in RSLogix 5000, and a timed sequence with an interlock on discrete outputs.",
  },
  {
    title: "Software",
    text: "Python and Flask on the scanner, from distance samples to a mesh with Open3D and PyMeshLab.",
  },
  {
    title: "Analysis tools",
    text: "MATLAB, C, Linux, Modbus, and TCP/IP from coursework, used with the hardware projects.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        eyebrow="About"
        title={site.name}
        description="Computer engineering graduate in Lake Charles. Schematics, embedded hardware, and PLC labs."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
        <article className="schematic-frame space-y-5 rounded-xl p-6 text-ink-soft sm:p-8">
          <p>
            I finished a B.S.E. in Computer Engineering at {site.university} in {site.graduation}.
            Classes covered circuits, digital systems, microcontrollers, and programming. The
            projects here are the work I did with that.
          </p>
          <p>
            I drew a motor-drive schematic in KiCad and Eagle for two stepper drivers. For
            senior design I built a 3D scanner: a distance sensor on a moving axis, a turntable,
            and software that turns the readings into a mesh. I also built a smoke and flame
            alarm on an Arduino MKR.
          </p>
          <p>
            On the PLC side I wrote a ControlLogix temperature loop in RSLogix 5000 and an
            Allen-Bradley traffic sequence with an interlock. I am an IEEE member, and I
            presented at the 13th LSU Engineering Convention on April 17, 2026.
          </p>
        </article>

        <aside className="space-y-4">
          <div className="rounded-xl bg-navy p-5 text-white shadow-[var(--shadow)]">
            <div className="panel-label !text-[#e4c48a]">Professional focus</div>
            <ul className="mt-3 space-y-2 text-sm text-white/90">
              {site.targetRoles.slice(0, 5).map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
          </div>
          <div className="schematic-frame rounded-xl p-5">
            <div className="panel-label">Education</div>
            <p className="mt-2 font-semibold text-navy">{site.university}</p>
            <p className="text-sm text-ink-soft">{site.degree}</p>
            <p className="mt-1 text-sm text-muted">{site.graduation}</p>
            <p className="mt-3 text-sm text-ink-soft">{site.location}</p>
          </div>
        </aside>
      </div>

      <section className="mt-14">
        <div className="panel-label">Work</div>
        <h2 className="display-font mt-2 text-3xl font-bold text-navy">
          What I have built
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {foundations.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow)]"
            >
              <h3 className="display-font text-lg font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <ButtonLink href="/projects">View engineering projects</ButtonLink>
        <ButtonLink href="/skills" variant="secondary">
          Engineering skills
        </ButtonLink>
      </div>
    </div>
  );
}
