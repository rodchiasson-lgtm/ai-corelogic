/*
 * AI-CoreLogic Hero Section
 * Theme: Deep Intelligence — full-bleed dark hero, asymmetric layout
 * Features: Animated particle dots, gradient text headline, CTA buttons
 */

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";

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
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Particle canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    const particles: { x: number; y: number; vx: number; vy: number; r: number; alpha: number }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 200, ${p.alpha})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 212, 200, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animFrame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleScroll = () => {
    const el = document.querySelector("#services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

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

      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.6 }}
      />

      {/* Decorative glow orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-5 animate-glow"
        style={{ background: "radial-gradient(circle, #00D4C8 0%, transparent 70%)" }} />
      <div className="absolute bottom-1/3 right-1/3 w-64 h-64 rounded-full opacity-5 animate-glow"
        style={{ background: "radial-gradient(circle, #2563EB 0%, transparent 70%)", animationDelay: "1.5s" }} />

      <div className="hero-coordinates" aria-hidden="true">
        <span>ACL / MISSION-READY</span>
        <span>46.8139° N / 71.2080° W</span>
      </div>

      {/* Content */}
      <div className="container relative z-10 flex flex-col items-stretch justify-center" style={{ minHeight: "100vh", paddingTop: "6rem", paddingBottom: "10rem" }}>
        <div className="hero-copy-panel max-w-3xl">
          {/* Mono label */}
          <div
            className={`mono-label flex items-center gap-3 mb-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <span className="pulse-dot inline-block" />
            <span className="gradient-text font-semibold">Intelligence for Life</span>
            <span className="hidden sm:inline"> / AI Operating Architecture / SMB Transformation</span>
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

          {/* Trust badges */}
          <div
            className={`mt-12 flex flex-wrap items-center gap-4 transition-all duration-700 delay-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
              {[
              { value: "01", label: "Diagnose" },
              { value: "02", label: "Architect" },
              { value: "03", label: "Operationalize" },
            ].map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-4">
                <div>
                  <div
                    className="gradient-text font-bold text-2xl leading-none"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5" style={{ fontFamily: "var(--font-mono)" }}>
                    {stat.label}
                  </div>
                </div>
                {i < 2 && <div className="w-px h-8" style={{ background: "rgba(0,212,200,0.2)" }} />}
              </div>
            ))}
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

      {/* Trusted by band */}
      <div className="absolute bottom-20 left-0 right-0">
        <div className="container">
          <div
            className={`transition-all duration-700 delay-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <p className="mono-label text-xs mb-4 opacity-50">Deployment sequence / End-to-end execution</p>
            <div className="flex flex-wrap gap-6 items-center">
              {["Discovery", "Use-Case Architecture", "Implementation", "Governance", "Maturity"].map((name) => (
                <span
                  key={name}
                  className="text-slate-600 text-sm font-medium"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={handleScroll}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors"
        aria-label="Scroll down"
      >
        <span className="mono-label text-xs">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </button>
    </section>
  );
}
