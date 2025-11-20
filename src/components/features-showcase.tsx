import { primaryFeatures } from "@/data/content";

export function FeaturesShowcase() {
  return (
    <section
      id="features"
      className="relative mx-auto max-w-6xl space-y-10 px-6 py-24"
    >
      <div className="pointer-events-none absolute inset-x-0 top-28 -z-10 h-96 bg-gradient-to-r from-indigo-500/10 via-sky-500/10 to-emerald-500/10 blur-3xl" />
      <div className="flex flex-col gap-4 text-center md:text-left">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-foreground/50">
          Capabilities
        </p>
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Everything operators need to ship autonomous programs safely.
        </h2>
        <p className="text-pretty text-base text-foreground/70 sm:text-lg md:max-w-2xl">
          Build, test, and deploy complex agent ecosystems without context
          switching. Agentic keeps your human reviewers empowered while
          automation handles the heavy lifting.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {primaryFeatures.map((feature) => (
          <div
            key={feature.title}
            className="group relative overflow-hidden rounded-3xl border border-foreground/10 bg-background/60 p-8 shadow-lg shadow-indigo-500/5 transition hover:-translate-y-1"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="flex items-center gap-4">
              <span className="text-3xl">{feature.icon}</span>
              <h3 className="text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
            </div>
            <p className="mt-4 text-sm leading-6 text-foreground/70">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
