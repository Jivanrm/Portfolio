import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="panel-label !text-[#e4c48a]">{site.location}</div>
          <div className="display-font mt-2 text-2xl font-bold tracking-wide">
            {site.name}
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
            {site.shortHeadline} Graduated {site.graduation} from {site.university}.
          </p>
          <div className="mt-5">
            <Link
              href="/contact"
              className="inline-flex rounded-md border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Contact
            </Link>
          </div>
        </div>

        <div>
          <div className="panel-label !text-[#e4c48a]">Navigate</div>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="panel-label !text-[#e4c48a]">Contact</div>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="hover:text-white">
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                GitHub
              </a>
            </li>
            <li>{site.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 text-xs text-white/50 sm:flex-row sm:justify-between sm:px-6">
          <span>© 2026 {site.name}</span>
          <span>{site.valueLine}</span>
        </div>
      </div>
    </footer>
  );
}
