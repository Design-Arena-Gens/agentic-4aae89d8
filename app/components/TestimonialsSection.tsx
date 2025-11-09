const testimonials = [
  {
    quote:
      "OpenAI powers our global support automation. We shipped multilingual voice agents that resolve 72% of cases autonomously, while maintaining brand tone and compliance.",
    name: "Jamie Ortega",
    role: "Chief Experience Officer · Intercom",
    result: "72% automated resolutions"
  },
  {
    quote:
      "The latency, monitoring, and governance controls outpaced legacy providers by months. Shipping agents into 31 markets in under 8 weeks was unprecedented.",
    name: "Priya Natarajan",
    role: "SVP Product · Atlassian",
    result: "31 markets launched"
  },
  {
    quote:
      "OpenAI gives our teams an AI platform that respects enterprise guardrails. We fine-tune domain-specific copilots daily with zero security escalations.",
    name: "Marcus Liu",
    role: "Director of AI Platform · Morgan Stanley",
    result: "0 security escalations"
  }
];

export function TestimonialsSection() {
  return (
    <section
      id="updates"
      className="mx-auto mt-32 w-[min(1100px,90vw)] space-y-12 rounded-3xl border border-white/10 bg-slate-900/50 px-8 py-16 backdrop-blur-2xl sm:px-14"
    >
      <header className="section-heading">
        <span>Proof</span>
        <h2>Trusted by leaders shipping category-defining experiences.</h2>
        <p>
          From high-growth startups to Fortune 100 enterprises, OpenAI is
          powering durable AI strategy with measurable business outcomes.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article
            key={testimonial.name}
            className="flex h-full flex-col gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_24px_50px_rgba(8,47,73,0.4)] backdrop-blur-xl"
          >
            <p className="text-sm leading-relaxed text-slate-200/80">
              “{testimonial.quote}”
            </p>
            <div className="mt-auto flex flex-col gap-2">
              <p className="text-sm font-semibold text-white">
                {testimonial.name}
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-200/60">
                {testimonial.role}
              </p>
              <p className="text-sm font-medium text-brand-emerald">
                {testimonial.result}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
