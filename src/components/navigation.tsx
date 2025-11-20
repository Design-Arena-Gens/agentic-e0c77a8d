import Link from "next/link";
import { navigationLinks } from "@/data/content";

export function Navigation() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center bg-gradient-to-b from-background/90 via-background/70 to-transparent backdrop-blur-md">
      <nav className="flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="#" className="text-lg font-semibold tracking-tight">
          <span className="rounded-md bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 px-2 py-1 text-sm font-bold uppercase text-white shadow-sm">
            Agentic
          </span>
        </Link>
        <div className="hidden gap-8 text-sm font-medium text-foreground/80 md:flex">
          {navigationLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <Link
          href="#cta"
          className="hidden rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background transition hover:shadow-lg md:inline-flex"
        >
          Launch Workflow
        </Link>
      </nav>
    </header>
  );
}
