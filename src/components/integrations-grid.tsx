import { integrations } from "@/data/content";

export function IntegrationsGrid() {
  return (
    <section
      id="integrations"
      className="mx-auto max-w-6xl px-6 py-24 text-center md:text-left"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-foreground/50">
            Ecosystem
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Plug into the stack you already run.
          </h2>
          <p className="max-w-xl text-sm text-foreground/70">
            Native connectors keep data flowing across your SaaS tools, data
            warehouses, and proprietary APIs. Sync targets refresh every five
            minutes to ensure automations ship with the freshest context.
          </p>
        </div>
        <div className="w-full max-w-sm rounded-3xl border border-foreground/10 bg-background/70 p-6 text-left shadow-lg shadow-indigo-500/5">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-foreground/50">
            Featured Launch
          </p>
          <h3 className="mt-2 text-lg font-semibold text-foreground">
            Snowflake Native App
          </h3>
          <p className="mt-2 text-sm text-foreground/70">
            Deploy agent outputs directly into Snowflake Data Apps with zero
            middleware, fine-grained governance, and secure secrets rotation.
          </p>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {integrations.map((name) => (
          <div
            key={name}
            className="flex h-20 items-center justify-center rounded-2xl border border-dashed border-foreground/15 bg-background/60 text-sm font-semibold text-foreground/70 transition hover:border-foreground/40 hover:text-foreground"
          >
            {name}
          </div>
        ))}
      </div>
    </section>
  );
}
