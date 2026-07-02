/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FAQS_DATA } from "../data";
import LucideIcon from "./LucideIcon";

export default function FAQ() {
  const [activeFaqId, setActiveFaqId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setActiveFaqId(activeFaqId === id ? null : id);
  };

  return (
    <section
      id="faq"
      className="bg-white py-20 dark:bg-gray-900 text-gray-900 dark:text-gray-100 relative"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-[2px] w-8 bg-[#FF6F00]" />
            <span className="text-[#FF6F00] font-bold text-xs uppercase tracking-widest">Answers Hub</span>
          </div>
          <h2 className="mt-2 font-sans text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 h-1 w-16 bg-gradient-to-r from-[#1565C0] to-[#FF6F00] mx-auto rounded-full" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
            Have questions about pricing, intellectual properties, or milestones? Explore our most popular answers here.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQS_DATA.map((faq) => {
            const isOpen = activeFaqId === faq.id;

            return (
              <div
                key={faq.id}
                className="rounded-xl border border-gray-100 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-800/40 overflow-hidden"
              >
                {/* Accordion Trigger */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex justify-between items-center text-left p-5 sm:p-6 font-sans text-sm sm:text-base font-bold text-gray-900 dark:text-white focus:outline-none hover:bg-gray-100/40 dark:hover:bg-gray-800/80 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xs rounded bg-blue-100 px-2 py-0.5 text-[#1565C0] dark:bg-blue-900/50 dark:text-blue-300 uppercase tracking-widest font-extrabold font-mono shrink-0">
                      {faq.category}
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-gray-400 shrink-0"
                  >
                    <LucideIcon name="ChevronDown" size={18} />
                  </motion.div>
                </button>

                {/* Accordion Content with AnimatePresence */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="p-5 sm:p-6 pt-0 text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-gray-700/60 font-semibold">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
