import { workflowSteps } from "@/data/content";

export function WorkflowTimeline() {
  return (
    <section id="workflow" className="bg-foreground/5 py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 md:flex-row">
        <div className="md:w-1/3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-foreground/60">
            Execution loop
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Ship the entire lifecycle from idea to production without leaving
            one surface.
          </h2>
          <p className="mt-4 text-sm text-foreground/70">
            Step through each moment of your automation journey with guided
            guardrails, live simulation, and shared documentation that stays in
            sync automatically.
          </p>
        </div>
        <div className="relative flex-1 border-l border-dashed border-foreground/20 pl-8">
          <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-sky-500 shadow-lg shadow-indigo-500/40" />
          <div className="space-y-10">
            {workflowSteps.map((step, index) => (
              <div key={step.title} className="relative">
                <div className="absolute -left-[32px] flex h-10 w-10 items-center justify-center rounded-full border border-foreground/10 bg-background text-sm font-semibold text-foreground">
                  {index + 1}
                </div>
                <div className="rounded-3xl border border-foreground/10 bg-background p-6 shadow-md shadow-indigo-900/5">
                  <h3 className="text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-foreground/70">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
