import { testimonials } from "@/data/content";

export function TestimonialsCarousel() {
  return (
    <section
      id="testimonials"
      className="bg-gradient-to-br from-foreground/5 via-background to-foreground/5 py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-foreground/60">
            Operators on Agentic
          </p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Teams design, observe, and scale automations they can rely on.
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.author}
              className="flex h-full flex-col justify-between rounded-3xl border border-foreground/10 bg-background/80 p-6 text-left shadow-lg shadow-indigo-900/5"
            >
              <blockquote className="text-sm leading-6 text-foreground/80">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 text-sm font-semibold text-foreground">
                {testimonial.author}
                <span className="block text-xs font-normal uppercase tracking-[0.2em] text-foreground/50">
                  {testimonial.role}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
