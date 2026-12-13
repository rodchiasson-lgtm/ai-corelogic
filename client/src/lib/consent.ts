/*
 * Cookie consent: Google Analytics and Umami load only after the visitor accepts.
 * The choice is kept in localStorage; "reject" after "accept" clears GA cookies and reloads.
 */

const KEY = "aicl-cookie-consent";
const GA_ID = "G-YK2ED7G2SC";
export type Consent = "accepted" | "rejected";

export const getConsent = (): Consent | null => {
  const v = localStorage.getItem(KEY);
  return v === "accepted" || v === "rejected" ? v : null;
};

export function loadAnalytics() {
  const w = window as any;
  if (w.gtag) return;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    w.dataLayer.push(arguments);
  };
  w.gtag("js", new Date());
  // Send the page address without its query string, so nothing typed into a URL reaches Google.
  w.gtag("config", GA_ID, { page_location: location.origin + location.pathname });
  addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);

  const endpoint = import.meta.env.VITE_ANALYTICS_ENDPOINT;
  const siteId = import.meta.env.VITE_ANALYTICS_WEBSITE_ID;
  if (endpoint && siteId) addScript(`${endpoint}/umami`, { "data-website-id": siteId });
}

export function setConsent(choice: Consent) {
  const previous = getConsent();
  localStorage.setItem(KEY, choice);
  if (choice === "accepted") return loadAnalytics();
  if (previous === "accepted") {
    // Analytics already ran in this page: remove its cookies and reload so it stops.
    for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
      if (name.startsWith("_ga")) {
        for (const domain of ["", `; domain=${location.hostname}`, `; domain=.${location.hostname.split(".").slice(-2).join(".")}`]) {
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
        }
      }
    }
    location.reload();
  }
}

function addScript(src: string, attrs: Record<string, string> = {}) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
  document.head.appendChild(s);
}
