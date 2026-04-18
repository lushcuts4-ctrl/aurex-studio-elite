/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Lenis from "lenis";
import Home from "./pages/Home";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import Dashboard from "./pages/Dashboard";
import Chatbot from "./components/Chatbot";
import Preloader from "./components/Preloader";
import SoundToggle from "./components/SoundToggle";
import { SoundProvider } from "./lib/SoundContext";

export default function App() {
  const { pathname } = useLocation();

  // Scroll to top on route change using Lenis
  useEffect(() => {
    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  // Initialize Lenis for smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    // Expose lenis to window for global access
    (window as any).lenis = lenis;

    // Update Lenis on route change or content update
    const resizeObserver = new ResizeObserver(() => {
      lenis.resize();
    });
    resizeObserver.observe(document.body);

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
      (window as any).lenis = null;
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <SoundProvider>
      <div className="relative min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-white overflow-x-hidden">
        <Preloader />
        <SoundToggle />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsAndConditions />} />
        </Routes>
        
        <Chatbot />
      </div>
    </SoundProvider>
  );
}
