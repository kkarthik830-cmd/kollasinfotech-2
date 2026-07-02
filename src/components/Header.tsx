/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import LucideIcon from "./LucideIcon";

interface HeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onOpenQuote: () => void;
}

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Technologies", href: "#technologies" },
  { label: "Industries", href: "#industries" },
  { label: "Why Us", href: "#why-choose-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" }
];

export default function Header({ isDarkMode, toggleDarkMode, onOpenQuote }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active link tracker on scroll
      const sections = NAV_ITEMS.map(item => item.href.slice(1));
      let currentSection = "home";

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.getElementById(href.slice(1));
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 shadow-md backdrop-blur-md dark:bg-gray-900/95"
            : "bg-transparent py-4 dark:bg-transparent"
        }`}
        id="app-header"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo in Geometric Balance style */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "#home")}
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="w-10 h-10 bg-[#1565C0] rounded-lg flex items-center justify-center shadow-md transition-all duration-300 group-hover:scale-105 group-hover:rotate-6 shrink-0">
                <div className="w-6 h-6 border-2 border-white rounded-sm rotate-45 flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#FF6F00] rounded-full"></div>
                </div>
              </div>
              <div className="flex flex-col">
                <h1 className="text-lg font-black tracking-tight text-[#1565C0] dark:text-white leading-none">
                  KOLLAS <span className="text-[#FF6F00]">INFOTECH</span>
                </h1>
                <p className="text-[9px] uppercase tracking-widest font-semibold text-gray-500 dark:text-gray-400 leading-none mt-1">
                  Empowering Technology
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-2 py-1 text-xs font-bold uppercase transition-all duration-200 hover:text-[#1565C0] dark:hover:text-blue-400 ${
                    activeSection === item.href.slice(1)
                      ? "text-[#1565C0] border-b-2 border-[#1565C0] dark:text-blue-400 dark:border-blue-400"
                      : "text-gray-600 dark:text-gray-300"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Actions (Toggle Theme + CTA button) */}
            <div className="hidden sm:flex items-center gap-3">
              <button
                onClick={toggleDarkMode}
                className="rounded-lg border border-gray-200 p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200 transition-colors"
                aria-label="Toggle Theme"
                id="theme-toggle-desktop"
              >
                <LucideIcon name={isDarkMode ? "Sun" : "Moon"} size={16} />
              </button>

              <button
                onClick={onOpenQuote}
                className="rounded-md bg-[#1565C0] px-6 py-2.5 text-xs font-bold text-white hover:bg-blue-700 shadow-md transition-all hover:scale-[1.02] uppercase tracking-wider"
              >
                Get Free Quote
              </button>
            </div>

            {/* Mobile controls (hamburger + theme toggle) */}
            <div className="xl:hidden flex items-center gap-2">
              <button
                onClick={toggleDarkMode}
                className="rounded-xl border border-gray-200 p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200 transition-colors sm:hidden"
                aria-label="Toggle Theme"
                id="theme-toggle-mobile"
              >
                <LucideIcon name={isDarkMode ? "Sun" : "Moon"} size={16} />
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="rounded-xl border border-gray-200 p-2 text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
                id="mobile-menu-button"
              >
                <LucideIcon name={isOpen ? "X" : "Menu"} size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Drawer Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm xl:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Drawer Content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-30 w-full max-w-sm bg-white p-6 shadow-2xl dark:bg-gray-900 xl:hidden flex flex-col"
              id="mobile-drawer"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
                <span className="font-sans text-lg font-extrabold text-gray-900 dark:text-white">
                  Kollas<span className="text-amber-500">.</span>
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <LucideIcon name="X" size={20} />
                </button>
              </div>

              {/* Navigation links inside drawer */}
              <div className="flex-1 overflow-y-auto py-6 space-y-2">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`block rounded-xl px-4 py-3 text-sm font-semibold tracking-wide uppercase transition-colors ${
                      activeSection === item.href.slice(1)
                        ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                        : "text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800/50"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              {/* Drawer footer actions */}
              <div className="border-t border-gray-100 pt-6 dark:border-gray-800 space-y-3">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenQuote();
                  }}
                  className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-amber-500 py-3 text-center text-sm font-bold text-white shadow-md"
                >
                  Get Free Quote
                </button>
                <div className="flex justify-between items-center px-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Appearance</span>
                  <button
                    onClick={toggleDarkMode}
                    className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-600 dark:border-gray-700 dark:text-gray-300"
                  >
                    <LucideIcon name={isDarkMode ? "Sun" : "Moon"} size={14} />
                    {isDarkMode ? "Light Mode" : "Dark Mode"}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
