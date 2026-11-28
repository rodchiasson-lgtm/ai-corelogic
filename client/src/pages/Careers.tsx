import { useEffect } from "react";
import { ArrowRight, Check, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const APPLICATION_EMAIL = "admin@ai-corelogic.com";

function applicationBodyForRole(roleTitle: string) {
  return [
    `Hello AI-CoreLogic,\n\nI’m applying for the ${roleTitle} role in London, UK.`,
    "My CV is attached.\n\nA short note about my relevant experience:",
    "\n\nName:\nPhone:\nLinkedIn or portfolio:",
  ].join("\n\n");
}

function browserComposeUrl(provider: "gmail" | "outlook", subject: string, body: string) {
  const params = new URLSearchParams({ to: APPLICATION_EMAIL, body });
  if (provider === "gmail") {
    params.set("view", "cm");
    params.set("fs", "1");
    params.set("su", subject);
    return `https://mail.google.com/mail/?${params.toString()}`;
  }
  params.set("subject", subject);
  return `https://outlook.office.com/mail/deeplink/compose?${params.toString()}`;
}

const roles = [
  {
    number: "01",
    title: "Executive Sales",
    focus: "Client partnerships / SMB AI adoption",
    description:
      "Help small and mid-sized businesses move from AI interest to measurable operational value. You will lead consultative conversations, understand each organisation’s goals and workflows, and connect business priorities to practical AI training, system design, and implementation engagements.",
    responsibilities: [
      "Build relationships with SMB decision-makers and develop a thoughtful London-area pipeline.",
      "Lead discovery conversations that uncover valuable, feasible AI opportunities—not generic technology pitches.",
      "Explain how training, AI architecture, and implementation work together to help client teams adopt new systems.",
      "Partner with architects and delivery teams to shape clear proposals, success measures, and next steps.",
      "Support clients through the engagement journey, from initial assessment to implementation outcomes.",
    ],
    idealCandidate: [
      "Experienced in consultative or enterprise sales, ideally involving technology, AI, data, or transformation services.",
      "Able to build trust with business owners and senior stakeholders in SMB environments.",
      "Curious about AI systems and able to communicate their practical value, limits, and implementation needs clearly.",
      "Organised, commercially minded, and comfortable collaborating closely with technical delivery teams.",
      "Motivated by helping client teams learn, adopt, and sustain useful AI capabilities.",
    ],
    emailSubject: "Application: Executive Sales — London",
  },
  {
    number: "02",
    title: "Forward Deployed Engineer",
    focus: "AI systems / Architecture & implementation",
    description:
      "Work directly with SMB clients to design and deliver AI systems that fit real business processes. You will translate operational needs into system architecture, build and integrate practical solutions, and help client teams gain the training and confidence to use and improve them.",
    responsibilities: [
      "Map client workflows, data, systems, and constraints into implementable technical designs.",
      "Architect and prototype AI-enabled solutions, including model, retrieval, agent, integration, and evaluation components where appropriate.",
      "Implement and integrate systems with the client’s existing tools, data, and operational processes.",
      "Apply sound practices for security, privacy, reliability, human oversight, and ongoing evaluation.",
      "Deliver hands-on technical enablement so SMB teams can operate, maintain, and continuously improve their AI systems.",
      "Work across discovery, solution design, deployment, adoption, and feedback with business and technical stakeholders.",
    ],
    idealCandidate: [
      "A software or systems engineer who enjoys working close to users and business problems.",
      "Experience designing and implementing production software, integrations, data workflows, or AI/ML systems.",
      "Able to explain architecture and trade-offs in plain language and adapt designs to SMB constraints.",
      "Practical knowledge of APIs, cloud platforms, data security, and modern AI patterns is valuable.",
      "Patient and generous in teaching: you want client teams to understand and confidently use what you build.",
    ],
    emailSubject: "Application: Forward Deployed Engineer — London",
  },
];

export default function Careers() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Careers in AI Architecture & Implementation | AI-CoreLogic";
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.getAttribute("content") ?? null;
    description?.setAttribute(
      "content",
      "Explore London-based Executive Sales and Forward Deployed Engineer roles focused on practical AI training, system architecture, and implementation for SMBs.",
    );
    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== null) {
        description.setAttribute("content", previousDescription);
      }
    };
  }, []);

  return (
    <div className="site-shell min-h-screen" style={{ background: "#050B18" }}>
      <a className="skip-link" href="#careers-main">Skip to content</a>
      <Navbar />
      <main id="careers-main" className="hmi-flow">
        <section className="relative overflow-hidden border-b border-cyan-400/10 pb-14 pt-32 sm:pb-20 sm:pt-40">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 78% 35%, rgba(0,212,200,.13), transparent 38%), radial-gradient(ellipse at 8% 80%, rgba(37,99,235,.12), transparent 42%)",
            }}
          />
          <div className="container relative z-10">
            <div className="max-w-4xl">
              <div className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">
                <span className="pulse-dot inline-block" /> CAREERS / LONDON, UK
              </div>
              <h1
                className="text-5xl font-extrabold leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Build AI that works for <span className="gradient-text">real businesses.</span>
              </h1>
              <p className="mt-7 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                We help small and mid-sized businesses turn AI ambition into useful capability. Our work brings practical training together with thoughtful system architecture, implementation, and adoption—so teams can use what they build.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#open-roles" className="btn-primary inline-flex min-h-12 items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold">
                  Explore open roles <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" /> London, United Kingdom
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-white/[0.06] bg-[#07111F]/65 py-12 sm:py-16" aria-labelledby="careers-approach">
          <div className="container grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-14">
            <div>
              <p className="mono-label mb-3">How we work / Learn, design, implement</p>
              <h2 id="careers-approach" className="text-3xl font-bold leading-tight text-white sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>
                Training is part of delivery—not an afterthought.
              </h2>
            </div>
            <p className="text-sm leading-7 text-slate-300 sm:text-base">
              Every engagement starts with the client’s business context. Together, we identify meaningful opportunities, architect and design systems that fit the work, implement them responsibly, and give the people who use them practical training. Both roles help make that complete path real for SMBs.
            </p>
          </div>
        </section>

        <section id="open-roles" className="scroll-mt-24 py-14 sm:py-20" aria-labelledby="open-roles-title">
          <div className="container">
            <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mono-label mb-3">Current opportunities / 02 roles</p>
                <h2 id="open-roles-title" className="text-3xl font-bold leading-tight text-white sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>
                  Bring practical AI into the work.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-slate-400">Both opportunities are based in London, UK. We’re looking for people who care about implementation and the capability clients gain from it.</p>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              {roles.map((role) => (
                <article key={role.number} className="flex h-full flex-col rounded-2xl border border-cyan-300/15 bg-[#07111F]/85 p-5 shadow-[0_24px_80px_rgba(0,0,0,.22)] sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.17em] text-cyan-300">Role {role.number}</p>
                      <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl" style={{ fontFamily: "var(--font-display)" }}>{role.title}</h3>
                      <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500">{role.focus}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-cyan-300/15 bg-cyan-300/[0.04] px-3 py-1.5 text-[10px] text-cyan-200">
                      <MapPin className="h-3 w-3" aria-hidden="true" /> London, UK
                    </span>
                  </div>

                  <div className="mt-6 border-t border-white/[0.07] pt-5">
                    <h4 className="text-sm font-semibold text-white">Role description</h4>
                    <p className="mt-3 text-sm leading-6 text-slate-300">{role.description}</p>
                  </div>

                  <div className="mt-6 grid gap-6 border-t border-white/[0.07] pt-5 sm:grid-cols-2">
                    <div>
                      <h4 className="text-sm font-semibold text-white">What you’ll do</h4>
                      <ul className="mt-4 space-y-3">
                        {role.responsibilities.map((item) => (
                          <li key={item} className="flex gap-2.5 text-xs leading-5 text-slate-400">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">Ideal candidate</h4>
                      <ul className="mt-4 space-y-3">
                        {role.idealCandidate.map((item) => (
                          <li key={item} className="flex gap-2.5 text-xs leading-5 text-slate-400">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={browserComposeUrl("gmail", role.emailSubject, applicationBodyForRole(role.title))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
                    >
                      Compose in Gmail <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={browserComposeUrl("outlook", role.emailSubject, applicationBodyForRole(role.title))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-glow inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
                    >
                      Open Outlook
                    </a>
                    <a
                      href={`mailto:${APPLICATION_EMAIL}?subject=${encodeURIComponent(role.emailSubject)}&body=${encodeURIComponent(applicationBodyForRole(role.title))}`}
                      className="inline-flex min-h-11 items-center justify-center rounded-lg px-3 py-2 text-sm text-slate-300 underline decoration-cyan-300/40 underline-offset-4 transition-colors hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                    >
                      Other email app
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-6 text-xs leading-5 text-slate-500">
              Attach your CV before sending. Gmail and Outlook open a browser compose draft; “Other email app” uses your device’s configured mail handler. Review the message and send it from your email account to <span className="select-all text-slate-300">{APPLICATION_EMAIL}</span> when ready.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
