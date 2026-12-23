import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { ProjectCard } from "@/components/ProjectCard";
import { site } from "@/content/site";
import { getProject } from "@/content/projects";
import { publicPath } from "@/lib/publicPath";

const proof = [
  {
    href: "/projects/pcb-development",
    src: "/media/pcb-development/motor-control-schematic.jpg",
    alt: "Motor control schematic with an Arduino MKR 1000, DRV8825 drivers, and a shift register",
    kicker: "Electrical design",
    title: "Motor-drive schematic",
    detail:
      "MKR 1000 WiFi, two DRV8825 channels, a 74HC595, and separate logic and motor returns. Captured, revised, and checked in simulation.",
    fit: "contain" as const,
  },
  {
    href: "/projects/3d-object-scanner",
    src: "/media/3d-object-scanner/hardware.jpg",
    alt: "Assembled 3D scanner with lead screws, turntable, control board, and wiring",
    kicker: "Embedded system",
    title: "3D object scanner",
    detail:
      "Time-of-flight sensing, dual-axis motion, a populated control board, and software that turns the samples into a mesh.",
  },
  {
    href: "/projects/smoke-flame-detection",
    src: "/media/smoke-flame-detection/hardware-prototype.jpg",
    alt: "Arduino MKR wired on a breadboard to sensor modules, an LED, and a buzzer",
    kicker: "Sensor circuit",
    title: "Smoke and flame alarm",
    detail:
      "Arduino MKR, two detector modules, an LED, and a piezo. Thresholds set on the bench until the alarm asserted and cleared.",
  },
];

const furtherRecord = [
  "temperature-controlled-ac",
  "plc-traffic-control",
] as const;

export default function HomePage() {
  const further = furtherRecord
    .map((slug) => getProject(slug))
    .filter((project) => project !== undefined);

  return (
    <div>
      <section className="hero-surface text-white">
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-20">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">
              {site.university} · B.S.E. Computer Engineering · {site.graduation}
            </p>
            <h1 className="display-font mt-4 text-4xl font-bold tracking-wide sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
              {site.name}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
              {site.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/projects" variant="light" className="!text-navy">
                View the projects
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" className="!border-white/40 !bg-transparent !text-white hover:!bg-white/10">
                Contact
              </ButtonLink>
            </div>
            <p className="mt-5 max-w-xl text-sm text-white/70">
              {site.location}. {site.valueLine}
            </p>
          </div>
          <ProfilePhoto />
        </div>
      </section>

      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {[
            { label: "Degree", value: "B.S.E. Computer Engineering" },
            { label: "Electrical", value: "Schematics, KiCad, Eagle" },
            { label: "Embedded", value: "Arduino, Raspberry Pi" },
            { label: "Recognition", value: "IEEE · LSU Convention" },
          ].map((item) => (
            <div key={item.label} className="accent-bar pl-3">
              <div className="panel-label">{item.label}</div>
              <div className="mt-0.5 text-sm font-semibold text-navy">{item.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <div className="panel-label">Hardware</div>
          <h2 className="display-font mt-2 text-3xl font-bold tracking-wide text-navy sm:text-4xl">
            Schematic, scanner, and alarm
          </h2>
          <p className="mt-3 text-ink-soft">
            A motor-drive schematic, the senior-design 3D scanner, and a smoke and flame alarm.
          </p>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {proof.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow)] transition hover:-translate-y-0.5 hover:border-blue hover:shadow-[var(--shadow-lg)]"
            >
              <div
                className={`relative aspect-[16/10] overflow-hidden ${
                  "fit" in item && item.fit === "contain" ? "bg-white" : "bg-panel"
                }`}
              >
                <Image
                  src={publicPath(item.src)}
                  alt={item.alt}
                  fill
                  className={
                    "fit" in item && item.fit === "contain"
                      ? "object-contain"
                      : "object-cover transition duration-500 group-hover:scale-[1.03]"
                  }
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <div className="panel-label">{item.kicker}</div>
                <h3 className="display-font mt-1.5 text-xl font-bold text-navy group-hover:text-blue">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.detail}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface/80">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <div className="panel-label">PLC</div>
              <h2 className="display-font mt-2 text-3xl font-bold tracking-wide text-navy sm:text-4xl">
                Allen-Bradley labs
              </h2>
              <p className="mt-3 text-ink-soft">
                A temperature loop on a ControlLogix, and a timed traffic sequence with an interlock.
              </p>
            </div>
            <ButtonLink href="/projects" variant="secondary">
              All projects
            </ButtonLink>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {further.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
