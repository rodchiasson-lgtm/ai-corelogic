import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getConsent, setConsent } from "@/lib/consent";

export default function Cookies() {
  const [choice, setChoice] = useState(getConsent);

  useEffect(() => {
    const previous = document.title;
    document.title = "Cookies | AI-CoreLogic";
    return () => {
      document.title = previous;
    };
  }, []);

  const update = (c: "accepted" | "rejected") => {
    setConsent(c);
    setChoice(c);
  };

  const status =
    choice === "accepted" ? "You've accepted analytics cookies." : choice === "rejected" ? "You've rejected analytics cookies." : "You haven't chosen yet, so analytics cookies are off.";

  return (
    <div className="site-shell min-h-screen" style={{ background: "#050B18" }}>
      <a className="skip-link" href="#cookies-main">Skip to content</a>
      <Navbar />
      <main id="cookies-main" className="container max-w-3xl pb-20 pt-32 sm:pt-40">
        <h1 className="text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
          Cookies
        </h1>
        <div className="mt-8 space-y-5 leading-7 text-slate-300">
          <p>
            We only use cookies for analytics, and only if you agree. Analytics tells us which pages are visited and which
            downloads are used, so we can improve the site. We don't use advertising cookies.
          </p>
          <h2 className="pt-4 text-2xl font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>What we use</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-white">Google Analytics</strong> (cookies named <code>_ga</code> and{" "}
              <code>_ga_…</code>, kept for up to 2 years): counts visits, pages viewed and downloads. Run by Google.
            </li>
            <li>
              <strong className="text-white">Umami</strong>: counts visits without cookies. We load it only if you accept
              analytics too.
            </li>
            <li>
              <strong className="text-white">Your choice</strong> is saved in your browser's local storage so we don't
              ask again.
            </li>
          </ul>
          <h2 className="pt-4 text-2xl font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>Change your choice</h2>
          <p aria-live="polite">{status}</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => update("accepted")} className="btn-outline-glow min-h-11 rounded-lg px-5 text-sm font-semibold">
              Accept analytics
            </button>
            <button type="button" onClick={() => update("rejected")} className="btn-outline-glow min-h-11 rounded-lg px-5 text-sm font-semibold">
              Reject analytics
            </button>
          </div>
          <p className="pt-4 text-sm text-slate-400">
            Questions? Email <a href="mailto:admin@ai-corelogic.com" className="text-cyan-300 hover:text-white">admin@ai-corelogic.com</a>.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
