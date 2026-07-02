/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Industries from "./components/Industries";
import Process from "./components/Process";
import WhyChooseUs from "./components/WhyChooseUs";
import Technologies from "./components/Technologies";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import QuoteModal from "./components/QuoteModal";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check local storage or defaults to light mode
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("kollas_dark_mode");
      return saved === "true";
    }
    return false;
  });

  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  useEffect(() => {
    // Dynamic theme application on document element
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("kollas_dark_mode", String(isDarkMode));
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 transition-colors duration-300 dark:bg-gray-900 dark:text-gray-100 selection:bg-blue-600/10 selection:text-blue-600">
      
      {/* Premium Sticky Header */}
      <Header
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onOpenQuote={() => setIsQuoteOpen(true)}
      />

      {/* Main Content Layout Sections */}
      <main>
        {/* Hero Banner with credentials & counters */}
        <Hero onOpenQuote={() => setIsQuoteOpen(true)} />

        {/* Corporate Profile introducing company, mission, vision, values */}
        <About />

        {/* Service matrix cards with expandable modal drawers */}
        <Services />

        {/* Industry verticals detailing specialized features */}
        <Industries />

        {/* Agile milestone-based delivery process flow */}
        <Process />

        {/* Dynamic technology stack rating cards */}
        <Technologies />

        {/* Why Choose us highlight grid */}
        <WhyChooseUs />

        {/* Filterable case studies portfolio */}
        <Portfolio />

        {/* Client rating star reviews */}
        <Testimonials />

        {/* Knowledge logs and market guides */}
        <Blog />

        {/* Accordion answers list */}
        <FAQ />

        {/* HSR layout coordinate guide & validated request forms */}
        <Contact />
      </main>

      {/* Corporate directory & legal credits */}
      <Footer />

      {/* Floating utility nodes (WhatsApp, direct call, scroll top) */}
      <FloatingButtons />

      {/* Interactive instant pricing quote calculator */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
      />

    </div>
  );
}
