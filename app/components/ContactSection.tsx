export function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto mt-32 w-[min(1100px,90vw)] rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-400/15 via-slate-900/80 to-slate-950/80 px-8 py-16 text-white shadow-[0_34px_60px_rgba(8,47,73,0.55)] backdrop-blur-2xl sm:px-14"
    >
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div className="flex flex-col gap-5">
          <span className="eyebrow">Launch with OpenAI</span>
          <h2 className="text-4xl font-semibold leading-tight">
            Architect transformative intelligence with a dedicated partner team.
          </h2>
          <p className="text-lg text-slate-100/80">
            Collaborate with OpenAI solution architects, security engineers, and
            research specialists to design, deploy, and iterate bespoke AI
            systems. We co-create blueprints, proof-of-value, and production
            rollouts.
          </p>
          <div className="flex flex-wrap gap-3 text-sm text-slate-100/70">
            <span className="rounded-full border border-white/25 bg-white/10 px-4 py-2">
              Deployment blueprints
            </span>
            <span className="rounded-full border border-white/25 bg-white/10 px-4 py-2">
              Responsible AI review
            </span>
            <span className="rounded-full border border-white/25 bg-white/10 px-4 py-2">
              Executive workshops
            </span>
            <span className="rounded-full border border-white/25 bg-white/10 px-4 py-2">
              24/7 production support
            </span>
          </div>
        </div>
        <form className="grid gap-4 rounded-3xl border border-white/20 bg-white/5 p-6 text-sm shadow-[0_24px_45px_rgba(8,47,73,0.4)] backdrop-blur-xl">
          <div className="grid gap-1.5">
            <label htmlFor="name" className="text-xs uppercase tracking-[0.22em]">
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Ada Lovelace"
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-300/40"
            />
          </div>
          <div className="grid gap-1.5">
            <label
              htmlFor="email"
              className="text-xs uppercase tracking-[0.22em]"
            >
              Work email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@company.com"
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-300/40"
            />
          </div>
          <div className="grid gap-1.5">
            <label
              htmlFor="company"
              className="text-xs uppercase tracking-[0.22em]"
            >
              Company
            </label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="Global AI Corp"
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-300/40"
            />
          </div>
          <div className="grid gap-1.5">
            <label
              htmlFor="useCase"
              className="text-xs uppercase tracking-[0.22em]"
            >
              Primary use case
            </label>
            <select
              id="useCase"
              name="useCase"
              className="appearance-none rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-300/40"
            >
              <option value="" className="bg-slate-900 text-white">
                Choose a focus area
              </option>
              <option value="customer-experience" className="bg-slate-900">
                Customer experience automation
              </option>
              <option value="product-copilot" className="bg-slate-900">
                Product copilots & assistants
              </option>
              <option value="analytics" className="bg-slate-900">
                Knowledge search & analytics
              </option>
              <option value="sovereign" className="bg-slate-900">
                Sovereign & regulated workloads
              </option>
            </select>
          </div>
          <div className="grid gap-1.5">
            <label
              htmlFor="details"
              className="text-xs uppercase tracking-[0.22em]"
            >
              How can we help?
            </label>
            <textarea
              id="details"
              name="details"
              rows={4}
              placeholder="Tell us about your initiatives, timelines, and success metrics."
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-300/40"
            />
          </div>
          <button type="submit" className="button-primary">
            Connect with our team
          </button>
          <p className="text-xs text-white/60">
            By submitting, you agree to the processing of your data in accordance
            with our Privacy Policy.
          </p>
        </form>
      </div>
    </section>
  );
}
