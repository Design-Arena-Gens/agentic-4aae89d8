import Link from "next/link";

const metrics = [
  { label: "Global organizations", value: "38k+" },
  { label: "Daily prompts", value: "2.4B" },
  { label: "Latency reduction", value: "65%" },
  { label: "Enterprise uptime", value: "99.99%" }
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-44 pb-24 text-white">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,_rgba(14,116,144,0.25),_transparent_60%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(120deg,rgba(59,130,246,0.15),rgba(56,189,248,0)_60%),radial-gradient(circle_at_75%_25%,rgba(0,252,177,0.18),transparent_55%)]" />

      <div className="mx-auto flex w-[min(1100px,90vw)] flex-col items-center gap-12 text-center">
        <div className="blurred-border">
          <span>
            <span className="text-white">Introducing</span>
            <span className="text-brand-emerald"> GPT-Next Platform</span>
          </span>
        </div>
        <div className="flex flex-col gap-6">
          <h1 className="text-balance text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
            Build the future with the world’s most trusted AI platform.
          </h1>
          <p className="mx-auto max-w-2xl text-balance text-lg leading-relaxed text-slate-200/70">
            Ship intelligence into any product with cutting-edge multimodal
            models, realtime orchestration, enterprise security, and resilient
            infrastructure scaled across 195 regions.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="#contact" className="button-primary">
            Build with OpenAI
          </Link>
          <Link
            href="https://platform.openai.com/docs/overview"
            target="_blank"
            className="button-secondary"
          >
            Explore platform docs
          </Link>
        </div>
        <div className="grid w-full grid-cols-2 gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur-xl md:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1">
              <span className="text-3xl font-semibold text-white">
                {metric.value}
              </span>
              <span className="text-sm uppercase tracking-[0.2em] text-slate-200/70">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
