const tiers = [
  {
    name: "GPT-4.1 Turbo",
    description:
      "Flagship reasoning model for complex knowledge work, live analytics, and conversational copilots with memory.",
    specs: [
      { label: "Context window", value: "256k tokens" },
      { label: "Streaming latency", value: "85 ms median" },
      { label: "Reliability SLA", value: "99.99%" }
    ]
  },
  {
    name: "GPT-4o mini",
    description:
      "Lightweight multimodal intelligence optimized for cost efficiency and on-device assistive experiences.",
    specs: [
      { label: "Modalities", value: "Text · Vision · Audio" },
      { label: "Cost efficiency", value: "6× lower per token" },
      { label: "Realtime endpoints", value: "WebRTC, SSE, WebSocket" }
    ]
  },
  {
    name: "Custom fine-tunes",
    description:
      "Bring proprietary datasets, domain lexicons, and retrieval pipelines to craft bespoke, aligned models.",
    specs: [
      { label: "Training runtime", value: "< 1 hour per epoch" },
      { label: "Retention", value: "Zero data retention optional" },
      { label: "Evaluation", value: "Automated bias & safety gating" }
    ]
  }
];

export function ModelsSection() {
  return (
    <section
      id="models"
      className="mx-auto mt-28 w-[min(1100px,90vw)] space-y-12 rounded-3xl border border-white/10 bg-slate-900/50 p-10 pb-12 backdrop-blur-2xl sm:p-14"
    >
      <header className="section-heading">
        <span>Models</span>
        <h2>Multimodal intelligence engineered for production reality.</h2>
        <p>
          Choose from flagship GPT-4 series, cost-optimized GPT-4o mini, or
          deploy custom fine-tunes with granular evaluations. Bridge every mode,
          any latency profile.
        </p>
      </header>
      <div className="grid gap-8 lg:grid-cols-3">
        {tiers.map((tier) => (
          <article
            key={tier.name}
            className="relative flex h-full flex-col gap-5 rounded-[26px] border border-white/12 bg-gradient-to-br from-slate-800/60 via-slate-900/70 to-slate-950/70 p-6 shadow-[0_30px_60px_rgba(8,47,73,0.55)]"
          >
            <div className="absolute inset-0 -z-10 rounded-[26px] border border-white/5 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.12),_transparent_65%)]" />
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xl font-semibold text-white">{tier.name}</h3>
              <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-emerald-200/80">
                Production
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-200/65">
              {tier.description}
            </p>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <ul className="flex flex-col gap-4 text-sm text-slate-200/70">
                {tier.specs.map((spec) => (
                  <li key={spec.label} className="flex flex-col gap-1">
                    <span className="text-xs uppercase tracking-[0.25em] text-slate-200/60">
                      {spec.label}
                    </span>
                    <span className="text-base font-medium text-white">
                      {spec.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
