const pillars = [
  {
    title: "Unified Model Fabric",
    description:
      "Orchestrate GPT-4.1, GPT-o-mini, and custom fine-tunes in a single pipeline with automatic routing, context caching, and tool handoffs.",
    bullets: [
      "Native multimodality across text, audio, and vision",
      "Memory graphs with enterprise-grade governance",
      "Realtime streaming with sub-100ms responses"
    ]
  },
  {
    title: "Enterprise Operating Layer",
    description:
      "Deploy confidently with policy-driven controls, SOC 2 and ISO 27001 compliance, and region-aware data residency.",
    bullets: [
      "Granular org-level role-based access & audit trails",
      "Dynamic red-teaming, toxicity, and jailbreak mitigation",
      "Private data connectors with zero retention"
    ]
  },
  {
    title: "Production Velocity",
    description:
      "Build faster with Studio blueprints, semantic tooling, and infrastructure that scales from prototype to global rollout.",
    bullets: [
      "Launch ready-made chat, voice, and agent templates",
      "SDKs for web, mobile, and server in 12 languages",
      "Observability across tokens, cost, and latency"
    ]
  }
];

export function PlatformSection() {
  return (
    <section
      id="platform"
      className="relative mx-auto mt-12 w-[min(1100px,90vw)] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] px-10 py-16 backdrop-blur-2xl sm:px-12 lg:px-16"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(0,252,177,0.14),transparent_55%)]" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.13),transparent_60%)]" />

      <div className="section-heading">
        <span>Platform</span>
        <h2>Every capability to operationalize intelligence.</h2>
        <p>
          Modular architecture to train, specialize, deploy, and monitor AI
          inside mission-critical products. Built for security, velocity, and
          scale.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {pillars.map((pillar) => (
          <article
            key={pillar.title}
            className="grid-highlight relative flex flex-col gap-5 rounded-3xl border border-white/10 bg-slate-900/25 p-6 shadow-[0_24px_50px_rgba(8,47,73,0.45)] backdrop-blur-xl"
          >
            <header className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-400/20 ring-1 ring-emerald-300/50">
                <span className="h-4 w-4 rounded-full bg-gradient-to-br from-emerald-400 to-sky-500 shadow-glow" />
              </span>
              <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
            </header>
            <p className="text-sm leading-relaxed text-slate-200/75">
              {pillar.description}
            </p>
            <ul className="flex flex-col gap-3 text-sm text-slate-200/70">
              {pillar.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-gradient-to-br from-emerald-400 to-sky-500 shadow-glow" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
