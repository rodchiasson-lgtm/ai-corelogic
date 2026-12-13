/*
 * AI-CoreLogic App
 * Theme: Deep Intelligence — dark theme by default
 */

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";

import WhatsAppWidget from "./components/WhatsAppWidget";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "@/pages/Home";
import Blueprint from "@/pages/Blueprint";
import Blog from "@/pages/Blog";
import BlogArticle from "./pages/BlogArticle";
import CategoryLanding from "./pages/CategoryLanding";
import Careers from "@/pages/Careers";
import Training from "./pages/Training";
import AiPolicyKit from "./pages/AiPolicyKit";
import Cookies from "./pages/Cookies";
import CookieBanner from "./components/CookieBanner";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/blueprint" component={Blueprint} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/:slug" component={BlogArticle} />
      <Route path="/category/:slug" component={CategoryLanding} />
      <Route path="/training" component={Training} />
      <Route path="/careers" component={Careers} />
      <Route path="/ai-policy-kit" component={AiPolicyKit} />
      <Route path="/cookies" component={Cookies} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster
            theme="dark"
            toastOptions={{
              style: {
                background: "#0D1B2E",
                border: "1px solid rgba(0,212,200,0.2)",
                color: "#F8FAFC",
              },
            }}
          />
          <Router />
      <WhatsAppWidget />
          <CookieBanner />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
