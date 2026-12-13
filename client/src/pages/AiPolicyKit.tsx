/*
 * Free AI policy kit for small UK businesses: a policy template and a starter AI tool register.
 * Reach is measured with GA4 events: "kit_download" per file, and "kit_download_session" once per visit,
 * each tagged with a fixed channel label (never free text from the URL).
 */

import { useEffect } from "react";
import { ArrowRight, Download, FileSpreadsheet, FileText } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAnalytics } from "@/hooks/useAnalytics";

const downloads = [
  {
    id: "policy",
    title: "AI use policy template",
    format: "Word document",
    href: "/downloads/AI-CoreLogic_AI-Use-Policy_UK-Small-Business.docx",
    icon: FileText,
    points: [
      "Which AI tools staff may use, and who approves new ones",
      "What must never go into an AI tool, and what needs written approval first",
      "Checking AI output, decisions about people, and being honest with customers",
      "What to do if something goes wrong, and a six-monthly review",
    ],
  },
  {
    id: "register",
    title: "Starter AI tool register",
    format: "Excel workbook",
    href: "/downloads/AI-CoreLogic_Starter-AI-Tool-Register.xlsx",
    icon: FileSpreadsheet,
    points: [
      "One list of every AI tool you allow, with approved uses and data limits",
      "A column for what each provider's own terms say, and when you checked",
      "Review dates that fill themselves in",
      "Drop-down answers so everyone records tools the same way",
    ],
  },
];

const KNOWN_SOURCES = ["linkedin", "newsletter"];

export default function AiPolicyKit() {
  const { trackEvent } = useAnalytics();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Free AI use policy template for small UK businesses | AI-CoreLogic";
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.getAttribute("content") ?? null;
    description?.setAttribute(
      "content",
      "A free, plain-English AI use policy template and starter AI tool register for small UK businesses. Word and Excel, no sign-up.",
    );
    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== null) {
        description.setAttribute("content", previousDescription);
      }
    };
  }, []);

  const onDownload = (file: string) => {
    // Only known channel labels reach analytics, so nothing typed into the URL is passed on.
    const tag = new URLSearchParams(window.location.search).get("utm_source");
    const source = tag && KNOWN_SOURCES.includes(tag) ? tag : tag ? "other" : "untagged";
    trackEvent("kit_download", { file, source });
    if (!sessionStorage.getItem("kitDownloaded")) {
      sessionStorage.setItem("kitDownloaded", "1");
      trackEvent("kit_download_session", { source });
    }
  };

  return (
    <div className="site-shell min-h-screen" style={{ background: "#050B18" }}>
      <a className="skip-link" href="#kit-main">Skip to content</a>
      <Navbar />
      <main id="kit-main" className="hmi-flow">
        <section className="border-b border-cyan-400/10 pb-14 pt-32 sm:pb-20 sm:pt-40">
          <div className="container">
            <div className="max-w-3xl">
              <h1
                className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                A free AI use policy for <span className="gradient-text">small UK businesses.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                Your team is probably already using ChatGPT, Copilot or Gemini. These two templates help you decide which
                tools are allowed, what data stays out of them, and who checks the results. Plain English, ready to edit,
                no sign-up.
              </p>
              <a href="#downloads" className="btn-primary mt-9 inline-flex min-h-12 items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold">
                Get the templates <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="downloads" className="py-16 sm:py-20" aria-labelledby="downloads-title">
          <div className="container">
            <h2 id="downloads-title" className="text-3xl font-bold leading-tight text-white sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>
              Two files that work together.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-400">
              The policy says staff may only use approved tools. The register is where you list them.
            </p>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {downloads.map(({ id, title, format, href, icon: Icon, points }) => (
                <article key={id} className="flex flex-col rounded-2xl border border-slate-700/70 bg-[#0B192B] p-6 sm:p-8">
                  <Icon className="h-7 w-7 text-cyan-400" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-5 text-xl font-semibold text-white" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{format}</p>
                  <ul className="mt-5 flex-1 space-y-2.5 text-sm leading-6 text-slate-300">
                    {points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={href}
                    download
                    onClick={() => onDownload(id)}
                    className="btn-outline-glow mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" /> Download {title.toLowerCase()}
                  </a>
                </article>
              ))}
            </div>

            <div className="mt-12 max-w-3xl border-t border-white/[0.08] pt-8 text-sm leading-7 text-slate-400">
              <p>
                Use and adapt these templates within your own organisation, free. Share this page with anyone who would
                find it useful; please don't resell the files. They are general information, not legal
                advice. UK data protection guidance is being updated after the Data (Use and Access) Act 2025, so check{" "}
                <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-cyan-300 underline underline-offset-4 hover:text-white">
                  the ICO's website
                </a>{" "}
                for the current position, and take professional advice if you work in a regulated sector such as health,
                finance or law. Drafted with an AI assistant and reviewed by AI-CoreLogic.
              </p>
              <p className="mt-4">
                Want help putting a policy in place, or choosing which AI tools are worth it?{" "}
                <a href="/#contact" className="font-semibold text-cyan-300 hover:text-white">Talk to us</a>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
