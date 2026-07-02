/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { COMPANY_INFO } from "../data";
import LucideIcon from "./LucideIcon";

export default function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const whatsAppMessage = encodeURIComponent("Hello Kollas Infotech! I saw your startup website and want to discuss a software project estimate.");
  const whatsAppUrl = `https://wa.me/918247065367?text=${whatsAppMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end pointer-events-none">
      
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            onClick={scrollToTop}
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#1565C0] text-white shadow-lg hover:bg-blue-700 transition-all hover:scale-105 cursor-pointer border border-white/10"
            aria-label="Scroll to Top"
            id="scroll-to-top"
          >
            <LucideIcon name="ArrowUp" size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Direct Call Floating button */}
      <motion.a
        href={`tel:${COMPANY_INFO.phone}`}
        whileHover={{ scale: 1.05 }}
        className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 text-white shadow-xl hover:bg-amber-600 transition-all cursor-pointer border border-white/10"
        aria-label="Call Sales Desk"
        id="call-floating-button"
      >
        <LucideIcon name="Phone" size={20} className="animate-pulse" />
      </motion.a>

      {/* WhatsApp Floating button */}
      <motion.a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl hover:bg-emerald-600 transition-all cursor-pointer border border-white/10"
        aria-label="WhatsApp Chat Support"
        id="whatsapp-floating-button"
      >
        <LucideIcon name="MessageSquare" size={20} />
      </motion.a>

    </div>
  );
}
