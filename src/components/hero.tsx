import Link from "next/link";

const stats = [
  { value: "12x", label: "Faster go-live" },
  { value: "98%", label: "Automation accuracy" },
  { value: "30+", label: "Managed integrations" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background:radial-gradient(circle_at_top,_rgba(60,0,255,0.35),_transparent_60%)]" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 pb-24 pt-40 text-center md:flex-row md:items-start md:text-left">
        <div className="flex-1 space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-background/70 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-foreground/70 backdrop-blur">
            Agentic Operations OS
          </p>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl xl:text-6xl">
            Launch autonomous workflows your operators can trust.
          </h1>
          <p className="max-w-xl text-pretty text-base text-foreground/70 sm:text-lg">
            Model drift, brittle scripts, and scattered dashboards slow teams
            down. Agentic orchestrates AI agents, human checkpoints, and rich
            observability in one command center—purpose-built for high-stakes
            operations.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="#cta"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 via-sky-500 to-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:scale-[1.02]"
            >
              Start Automating
            </Link>
            <Link
              href="#features"
              className="inline-flex items-center justify-center rounded-full border border-foreground/10 px-6 py-3 text-sm font-semibold text-foreground/70 transition hover:border-foreground/30 hover:text-foreground"
            >
              Explore capabilities
            </Link>
          </div>
        </div>
        <div className="flex-1">
          <div className="relative rounded-3xl border border-foreground/10 bg-background/60 p-6 shadow-xl shadow-indigo-950/5 backdrop-blur">
            <div className="mb-6 flex items-center justify-between text-xs font-medium uppercase tracking-[0.2em] text-foreground/50">
              <span>Agents Overview</span>
              <span>Live</span>
            </div>
            <div className="space-y-4 text-left text-sm">
              {[
                {
                  name: "Billing Guardian",
                  description:
                    "Validates invoices, reconciles ledgers, auto-escalates anomalies over $5k.",
                  status: "Healthy",
                  statusColor: "bg-emerald-500",
                },
                {
                  name: "SLA Negotiator",
                  description:
                    "Drafts and routes contract updates with human-in-the-loop checkpoints.",
                  status: "Pending review",
                  statusColor: "bg-amber-400",
                },
                {
                  name: "Retention Concierge",
                  description:
                    "Runs win-back experiments with real-time performance scoring.",
                  status: "Scaling",
                  statusColor: "bg-sky-500",
                },
              ].map((agent) => (
                <div
                  key={agent.name}
                  className="rounded-2xl border border-foreground/5 bg-foreground/5 p-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-foreground">
                      {agent.name}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-white ${agent.statusColor}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      {agent.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-foreground/70">
                    {agent.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-4 text-left text-sm font-medium text-foreground">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-foreground/10 bg-background/70 p-4 text-center shadow-sm backdrop-blur"
              >
                <div className="text-2xl font-semibold">{item.value}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-foreground/50">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
