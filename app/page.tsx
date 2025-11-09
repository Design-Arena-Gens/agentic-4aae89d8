"use client";

import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ModelsSection } from "./components/ModelsSection";
import { PlatformSection } from "./components/PlatformSection";
import { PricingSection } from "./components/PricingSection";
import { SecuritySection } from "./components/SecuritySection";
import { TestimonialsSection } from "./components/TestimonialsSection";

function TrustedBy() {
  const logos = [
    "Notion",
    "Canva",
    "Shopify",
    "Duolingo",
    "Stripe",
    "Spotify"
  ];
  return (
    <section className="mx-auto mt-16 w-[min(1020px,88vw)] rounded-3xl border border-white/10 bg-white/5 px-8 py-8 text-white/70 backdrop-blur-2xl">
      <div className="flex flex-col items-center gap-6 text-center">
        <span className="eyebrow">Trusted by iconic builders</span>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-lg font-semibold uppercase tracking-[0.35em] text-white/50">
          {logos.map((logo) => (
            <span key={logo} className="text-sm md:text-base">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function InnovationStack() {
  const highlights = [
    {
      title: "Generative Voice + Vision",
      description:
        "Design cinematic voice agents with studio-grade speech synthesis, expressive prosody, and live vision reasoning."
    },
    {
      title: "Autonomous Agents",
      description:
        "Chain tasks, tools, and memory with governance guardrails. Orchestrate human-in-the-loop reviews in realtime."
    },
    {
      title: "Knowledge Intelligence",
      description:
        "Ground models in your trusted data using embeddings, semantic caching, and orchestrated retrieval pipelines."
    },
    {
      title: "Developer Ecosystem",
      description:
        "SDKs, CLI, and templates across modern stacks. Type-safe APIs, streaming responses, and built-in evaluation harnesses."
    }
  ];
  return (
    <section className="mx-auto mt-24 w-[min(1100px,90vw)] overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70 px-8 py-14 backdrop-blur-2xl sm:px-14">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-5">
          <span className="eyebrow">Innovation stack</span>
          <h2 className="text-4xl font-semibold leading-tight text-white">
            Everything you need to ship generative intelligence that wins
            markets.
          </h2>
          <p className="text-base text-slate-200/75">
            Compose voice, vision, and reasoning building blocks into polished
            user experiences. Monitor every token, cost, and interaction with
            precision analytics.
          </p>
          <div className="grid gap-4 text-sm text-slate-200/70 md:grid-cols-2">
            {highlights.map((highlight) => (
              <div
                key={highlight.title}
                className="flex flex-col gap-2 rounded-2xl border border-white/15 bg-white/5 p-5"
              >
                <h3 className="text-white">{highlight.title}</h3>
                <p>{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="surface-gradient flex h-full flex-col justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] text-brand-emerald">
              Experience score
            </span>
            <p className="mt-3 text-4xl font-semibold text-white">97/100</p>
            <p className="mt-4 text-sm text-slate-100/70">
              Seamless human-quality voice, zero hallucination incidents, and
              dynamic fallback to curated knowledge bases.
            </p>
          </div>
          <div className="grid gap-4">
            <div className="stat-card">
              <h3>2.3×</h3>
              <span>Average increase in product adoption across pilots</span>
            </div>
            <div className="stat-card">
              <h3>40%</h3>
              <span>Reduction in operational costs with automated workflows</span>
            </div>
            <div className="stat-card">
              <h3>5M+</h3>
              <span>Daily conversations delivered with 99.99% uptime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="app-shell relative pb-24">
      <Header />
      <main className="flex flex-col items-center">
        <Hero />
        <TrustedBy />
        <PlatformSection />
        <InnovationStack />
        <ModelsSection />
        <SecuritySection />
        <TestimonialsSection />
        <PricingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
