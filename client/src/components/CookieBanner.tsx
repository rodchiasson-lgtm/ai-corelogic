import { useState } from "react";
import { getConsent, setConsent, type Consent } from "@/lib/consent";

/* Asks once; Accept and Reject are given equal weight, as UK guidance expects. */
export default function CookieBanner() {
  const [open, setOpen] = useState(() => getConsent() === null);
  if (!open) return null;

  const choose = (choice: Consent) => {
    setConsent(choice);
    setOpen(false);
  };

  return (
    <section
      role="region"
      aria-label="Cookie choice"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-xl border border-slate-700/80 bg-[#0B192B] p-5 shadow-lg sm:inset-x-6 sm:bottom-6"
    >
      <p className="text-sm leading-6 text-slate-300">
        We'd like to use analytics cookies (Google Analytics) to see which pages people visit, so we can improve the
        site. They only run if you say yes.{" "}
        <a href="/cookies" className="text-cyan-300 underline underline-offset-4 hover:text-white">
          Cookie details
        </a>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="btn-outline-glow min-h-11 rounded-lg px-5 text-sm font-semibold"
        >
          Accept analytics
        </button>
        <button
          type="button"
          onClick={() => choose("rejected")}
          className="btn-outline-glow min-h-11 rounded-lg px-5 text-sm font-semibold"
        >
          Reject analytics
        </button>
      </div>
    </section>
  );
}
