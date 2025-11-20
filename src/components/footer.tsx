import Link from "next/link";
import { navigationLinks } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-foreground/10 bg-background/80 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 text-sm text-foreground/60 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="font-semibold text-foreground">Agentic</span>{" "}
          Operations OS · © {new Date().getFullYear()}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {navigationLinks.map((nav) => (
            <Link
              key={nav.href}
              href={nav.href}
              className="transition hover:text-foreground"
            >
              {nav.label}
            </Link>
          ))}
        </div>
        <div className="flex gap-3">
          <Link
            href="mailto:hello@agentic.dev"
            className="transition hover:text-foreground"
          >
            Support
          </Link>
          <span aria-hidden="true">·</span>
          <Link
            href="https://status.agentic.dev"
            className="transition hover:text-foreground"
          >
            Status
          </Link>
        </div>
      </div>
    </footer>
  );
}
