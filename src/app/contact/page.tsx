import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Jivan R Mainali about electrical design, embedded hardware, instrumentation, and controls roles.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        eyebrow="Contact"
        title="Email or LinkedIn"
        description="Phone, email, LinkedIn, and GitHub."
      />

      <div className="mt-10 max-w-xl space-y-4">
        <div className="rounded-xl bg-navy p-6 text-white shadow-[var(--shadow)]">
          <div className="panel-label !text-[#e4c48a]">Direct</div>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-white/55">Name</dt>
              <dd className="mt-1 text-base font-semibold">{site.name}</dd>
            </div>
            <div>
              <dt className="text-white/55">Phone</dt>
              <dd className="mt-1">
                <a className="hover:underline" href={site.phoneHref}>
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-white/55">Email</dt>
              <dd className="mt-1 break-all">
                <a className="hover:underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-white/55">LinkedIn</dt>
              <dd className="mt-1">
                <a
                  className="hover:underline"
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  linkedin.com/in/thejivanrm
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-white/55">GitHub</dt>
              <dd className="mt-1">
                <a
                  className="hover:underline"
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github.com/JivanRM
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-white/55">Location</dt>
              <dd className="mt-1">{site.location}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
