/*
 * AI-CoreLogic Hero Section
 * Theme: Deep Intelligence — full-bleed dark hero, asymmetric layout
 * Features: headline, CTA buttons, operating-model panel
 */

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663498118390/juLcehvUK8ZLccnz5JYQE8/hero-bg-QTpdhF95r24ScsXKEygQNG.webp";
const operatingStages = [
  {
    number: "01",
    title: "Diagnose",
    description: "Find high-value AI opportunities, readiness gaps, and a sensible place to begin.",
    linkLabel: "Explore discovery & capabilities",
    href: "/blueprint#capabilities",
  },
  {
    number: "02",
    title: "Architect",
    description: "Connect business goals to the data, systems, governance, and roadmap required to deliver.",
    linkLabel: "See the delivery process",
    href: "/blueprint#process",
  },
  {
    number: "03",
    title: "Operationalize",
    description: "Build, integrate, train, and continuously improve AI with the people who run it.",
    linkLabel: "Follow the execution path",
    href: "/blueprint#process",
  },
];

export default function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero-command relative overflow-hidden" style={{ background: "#050B18", minHeight: "100vh" }}>
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050B18] via-[#050B18]/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-transparent" />

      {/* Content */}
      <div className="container relative z-10 flex flex-col items-stretch justify-center" style={{ minHeight: "100vh", paddingTop: "6rem", paddingBottom: "6rem" }}>
        <div className="hero-copy-panel max-w-3xl">
          {/* Mono label */}
          <div
            className={`mono-label flex items-center gap-3 mb-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <span className="gradient-text font-semibold">Intelligence for Life</span>
          </div>

          {/* Main headline */}
          <h1
            className={`text-[clamp(2rem,9vw,2.7rem)] md:text-[clamp(2.75rem,4.4vw,4.5rem)] transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "#F8FAFC",
            }}
          >
            Turn AI ambition into{" "}
            <span className="gradient-text">operating advantage.</span>
            <br />
            Built for the real business.
          </h1>

          {/* Subheadline */}
          <p
            className={`mt-6 text-lg text-slate-300 max-w-xl leading-relaxed transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ fontFamily: "var(--font-body)" }}
          >
            We diagnose where AI can produce measurable value, design the operating architecture, and lead implementation through adoption, governance, and maturity.
          </p>

          {/* CTA Buttons */}
          <div
            className={`mt-10 flex flex-wrap gap-4 transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            <button
              onClick={() => { const el = document.querySelector("#contact"); if (el) el.scrollIntoView({ behavior: "smooth" }); }}
              className="btn-primary flex items-center gap-2 px-7 py-3.5 rounded-lg text-base font-semibold"
            >
              Request an AI Briefing
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => { window.location.assign("/blueprint#capabilities"); }}
              className="btn-outline-glow flex items-center gap-2 px-7 py-3.5 rounded-lg text-base"
            >
              Review Capabilities
            </button>
          </div>

        </div>
        <nav className="hero-orbit-panel" aria-labelledby="operating-model-title">
          <span id="operating-model-title" className="hero-orbit-panel__label">OPERATING MODEL</span>
          <p className="hero-orbit-panel__intro">A practical path from opportunity to lasting business capability.</p>
          <div className="hero-orbit-panel__stages">
            {operatingStages.map((stage) => (
              <a
                key={stage.number}
                className="hero-orbit-panel__stage"
                href={stage.href}
                aria-label={`${stage.title}: ${stage.description} ${stage.linkLabel}`}
              >
                <span className="hero-orbit-panel__stage-number">{stage.number}</span>
                <span className="hero-orbit-panel__stage-content">
                  <span className="hero-orbit-panel__stage-title">{stage.title}</span>
                  <span className="hero-orbit-panel__stage-description">{stage.description}</span>
                  <span className="hero-orbit-panel__stage-link">{stage.linkLabel} <ArrowRight className="h-3 w-3" aria-hidden="true" /></span>
                </span>
              </a>
            ))}
          </div>
        </nav>
      </div>

    </section>
  );
}
