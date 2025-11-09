const plans = [
  {
    name: "Builder",
    price: "Usage based",
    description:
      "Launch pilots, prototypes, and customer demos with generous free credits and transparent usage alerts.",
    highlights: [
      "Gated API keys with org-level analytics",
      "GPT-4o mini and embedding models",
      "Realtime voice, speech-to-text, Whisper"
    ],
    cta: "Start for free"
  },
  {
    name: "Scale",
    price: "Custom commitment",
    description:
      "Partner with dedicated solution architects to ship to millions of users with enterprise-grade SLAs.",
    highlights: [
      "Priority access to flagship GPT-4.1",
      "Dedicated throughput & burst capacity",
      "24/7 support, compliance, and onboarding"
    ],
    featured: true,
    cta: "Talk to sales"
  },
  {
    name: "Sovereign",
    price: "Volume pricing",
    description:
      "For governments and regulated industries requiring single-tenant isolation, sovereign clouds, and custom controls.",
    highlights: [
      "Dedicated cluster isolation, on-prem connect",
      "Hardware security modules, customer-managed keys",
      "Regulatory reporting, region-specific deployments"
    ],
    cta: "Request access"
  }
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="mx-auto mt-32 w-[min(1100px,90vw)] space-y-12 rounded-3xl border border-white/10 bg-slate-900/60 px-8 py-16 backdrop-blur-2xl sm:px-14"
    >
      <header className="section-heading">
        <span>Pricing</span>
        <h2>From prototype to planet-scale with predictable economics.</h2>
        <p>
          Consumption-based pricing, flexible commitments, and enterprise
          credits align with your growth milestones. No surprises—ever.
        </p>
      </header>
      <div className="grid gap-8 md:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`flex h-full flex-col gap-6 rounded-[28px] border border-white/10 bg-white/5 p-7 shadow-[0_28px_60px_rgba(8,47,73,0.45)] backdrop-blur-xl ${
              plan.featured
                ? "border-emerald-400/40 bg-gradient-to-br from-emerald-400/20 via-slate-900/80 to-slate-950/80"
                : ""
            }`}
          >
            <header className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-[0.2em] text-slate-200/60">
                {plan.name}
              </span>
              <h3 className="text-3xl font-semibold text-white">{plan.price}</h3>
              <p className="text-sm leading-relaxed text-slate-200/70">
                {plan.description}
              </p>
            </header>
            <ul className="flex flex-col gap-3 text-sm text-slate-200/80">
              {plan.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 flex-shrink-0 rounded-full bg-gradient-to-br from-emerald-400 to-sky-500 shadow-[0_0_12px_rgba(59,130,246,0.7)]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className={`mt-auto inline-flex items-center justify-center rounded-full border px-4 py-3 text-sm font-semibold transition-all ${
                plan.featured
                  ? "border-white/30 bg-white/90 text-slate-900 hover:bg-white"
                  : "border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10"
              }`}
            >
              {plan.cta}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
