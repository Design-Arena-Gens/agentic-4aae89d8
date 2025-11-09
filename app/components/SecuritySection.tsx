const assurances = [
  {
    title: "End-to-end trust",
    description:
      "Private networking, customer-managed encryption keys, and granular tenant isolation protect your crown-jewel workloads.",
    detail:
      "Deploy in dedicated regions with optional data locality, double-blind encryption, and field-level retention policies."
  },
  {
    title: "Responsible AI pipeline",
    description:
      "Every request passes adaptive safeguards: jailbreak detection, toxicity thresholds, and contextual red teaming.",
    detail:
      "Out-of-the-box guardrails plus configurable safety profiles tuned to your brand voice and global compliance standards."
  },
  {
    title: "Transparent observability",
    description:
      "Real-time dashboards across latency, spend, and safety events. Export traces to your existing SIEM in one click.",
    detail:
      "Enterprise analytics, SOC integration, and predictive demand modeling ensure AI remains accountable and cost-aligned."
  }
];

export function SecuritySection() {
  return (
    <section
      id="security"
      className="relative mx-auto mt-32 w-[min(1100px,90vw)] overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70 py-14"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(120deg,rgba(59,130,246,0.16),rgba(15,23,42,0.4)),radial-gradient(circle_at_bottom_left,rgba(0,252,177,0.15),transparent_55%)]" />
      <div className="px-8 sm:px-14">
        <div className="section-heading">
          <span>Security</span>
          <h2>Security, governance, and accountability built in.</h2>
          <p>
            OpenAI delivers the safest path to deploying advanced intelligence.
            Compliance-ready controls, automated abuse mitigation, and
            transparent guardrails ship as defaults.
          </p>
        </div>
        <div className="grid gap-7 lg:grid-cols-3">
          {assurances.map((assurance) => (
            <article
              key={assurance.title}
              className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_40px_rgba(8,47,73,0.45)] backdrop-blur-lg"
            >
              <header className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">
                  {assurance.title}
                </h3>
                <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-emerald-400 to-sky-500 shadow-[0_0_18px_rgba(59,130,246,0.65)]" />
              </header>
              <p className="text-sm font-medium text-slate-200/80">
                {assurance.description}
              </p>
              <p className="text-sm leading-relaxed text-slate-200/65">
                {assurance.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-12 border-t border-white/10 px-8 py-10 sm:px-14">
        <div className="flex flex-col gap-8 rounded-3xl border border-emerald-300/30 bg-emerald-400/10 p-8 text-slate-900 backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl text-white">
            <p className="eyebrow text-emerald-200">Compliance leadership</p>
            <h3 className="mt-2 text-2xl font-semibold">
              Certified for SOC 2 Type II, HIPAA, ISO 27001, GDPR, and FedRAMP
              Moderate.
            </h3>
          </div>
          <div className="grid w-full max-w-sm grid-cols-2 gap-3 text-sm text-white/80">
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-center">
              Third-party audits
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-center">
              24/7 incident response
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-center">
              Dedicated support pods
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-center">
              Zero data retention*
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
