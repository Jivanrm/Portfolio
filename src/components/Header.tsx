"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/content/site";
import { publicPath } from "@/lib/publicPath";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#b87333]/70 bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" className="group min-w-0" onClick={() => setOpen(false)}>
          <div className="display-font truncate text-lg font-bold tracking-wide text-navy sm:text-xl">
            {site.name}
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "bg-blue-soft text-blue"
                  : "text-ink-soft hover:bg-panel hover:text-navy"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={publicPath(site.resume)}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 rounded-md border border-navy px-3 py-2 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
          >
            View my resume
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-border px-3 py-2 text-sm font-semibold text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="border-t border-border bg-surface px-4 py-3 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-3 py-2.5 text-sm font-medium ${
                    isActive(item.href)
                      ? "bg-blue-soft text-blue"
                      : "text-ink-soft hover:bg-panel"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={publicPath(site.resume)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="block rounded-md border border-navy px-3 py-2.5 text-center text-sm font-semibold text-navy"
              >
                View my resume
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
