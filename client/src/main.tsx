import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { getConsent, loadAnalytics } from "./lib/consent";

if (getConsent() === "accepted") loadAnalytics();

createRoot(document.getElementById("root")!).render(<App />);
