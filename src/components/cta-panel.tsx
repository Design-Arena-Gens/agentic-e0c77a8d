import Link from "next/link";

export function CtaPanel() {
  return (
    <section
      id="cta"
      className="mx-auto -mt-12 max-w-5xl translate-y-1/2 px-6 pb-24 sm:-mt-16"
    >
      <div className="rounded-4xl relative overflow-hidden rounded-[40px] border border-foreground/10 bg-gradient-to-br from-indigo-600 via-sky-500 to-emerald-500 p-[1px] shadow-2xl">
        <div className="rounded-[40px] bg-background/95 px-10 py-12 text-center sm:text-left">
          <div className="grid gap-8 sm:grid-cols-[1.5fr_1fr] sm:items-center">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-foreground/60">
                Ready to orbit
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Launch your first autonomous program in under an hour.
              </h2>
              <p className="text-sm text-foreground/70">
                Join the early access cohort for dedicated onboarding, expert
                playbooks, and priority support from operators who have scaled
                mission-critical automation.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <Link
                href="https://cal.com"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 via-sky-500 to-emerald-500 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:scale-[1.02]"
              >
                Book strategy session
              </Link>
              <Link
                href="/api/download"
                className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3 text-center text-sm font-semibold text-foreground/80 transition hover:border-white/30 hover:text-foreground"
              >
                Download onboarding deck
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
