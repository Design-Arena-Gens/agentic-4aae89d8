const footerLinks = [
  {
    title: "Platform",
    links: [
      { label: "Models", href: "#models" },
      { label: "Studio", href: "#platform" },
      { label: "Security", href: "#security" },
      { label: "Pricing", href: "#pricing" }
    ]
  },
  {
    title: "Resources",
    links: [
      {
        label: "Documentation",
        href: "https://platform.openai.com/docs/overview"
      },
      { label: "Research", href: "https://openai.com/research" },
      { label: "Safety", href: "https://openai.com/safety" },
      { label: "Blog", href: "https://openai.com/blog" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "https://openai.com/about" },
      { label: "Careers", href: "https://openai.com/careers" },
      { label: "Investors", href: "https://openai.com/investor" },
      { label: "Trust Center", href: "https://openai.com/trust" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="mx-auto mt-24 w-[min(1100px,90vw)] rounded-3xl border border-white/10 bg-slate-950/80 px-8 py-10 text-sm text-slate-200/70 backdrop-blur-2xl sm:px-14">
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 via-teal-400 to-sky-500 text-slate-950 shadow-lg shadow-emerald-500/30">
              OA
            </span>
            <div className="flex flex-col leading-tight">
              <span className="text-xs font-semibold uppercase tracking-[0.36em] text-emerald-200/70">
                OpenAI
              </span>
              <span className="text-lg font-semibold text-white">
                Visionary Platform
              </span>
            </div>
          </div>
          <p className="text-sm text-slate-200/70">
            Craft world-class AI experiences with a platform built for
            responsible innovation, trusted collaboration, and global scale.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://status.openai.com"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/80 transition hover:border-white/30 hover:bg-white/10"
            >
              Status
            </a>
            <a
              href="https://openai.com/policies/privacy-policy"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/80 transition hover:border-white/30 hover:bg-white/10"
            >
              Privacy
            </a>
            <a
              href="https://openai.com/policies/terms-of-use"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/80 transition hover:border-white/30 hover:bg-white/10"
            >
              Terms
            </a>
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {footerLinks.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <h4 className="text-xs uppercase tracking-[0.2em] text-white/80">
                {group.title}
              </h4>
              <ul className="flex flex-col gap-2 text-sm text-slate-200/70">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-200/50 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} OpenAI. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a
            href="https://x.com/openai"
            className="transition hover:text-white"
            aria-label="OpenAI on X"
          >
            X
          </a>
          <a
            href="https://www.linkedin.com/company/openai/"
            className="transition hover:text-white"
            aria-label="OpenAI on LinkedIn"
          >
            LinkedIn
          </a>
          <a
            href="https://youtube.com/@OpenAI"
            className="transition hover:text-white"
            aria-label="OpenAI on YouTube"
          >
            YouTube
          </a>
        </div>
      </div>
    </footer>
  );
}
