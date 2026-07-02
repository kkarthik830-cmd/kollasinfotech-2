/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS_DATA } from "../data";
import LucideIcon from "./LucideIcon";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  const activeTestimonial = TESTIMONIALS_DATA[currentIndex];

  return (
    <section
      id="testimonials"
      className="bg-white py-20 dark:bg-gray-900 text-gray-900 dark:text-gray-100 relative overflow-hidden"
    >
      {/* Background patterns */}
      <div className="absolute top-1/2 left-5 h-72 w-72 -translate-y-1/2 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-5 h-72 w-72 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-[2px] w-8 bg-[#FF6F00]" />
            <span className="text-[#FF6F00] font-bold text-xs uppercase tracking-widest">Client Reviews</span>
          </div>
          <h2 className="mt-2 font-sans text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-900 dark:text-white">
            What Our Valued Clients Say
          </h2>
          <div className="mt-4 h-1 w-16 bg-gradient-to-r from-[#1565C0] to-[#FF6F00] mx-auto rounded-full" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
            Read real feedback and success metrics shared by directors, managers, and co-founders across various commercial hubs in India.
          </p>
        </div>

        {/* Testimonial Active Display Card */}
        <div className="relative max-w-4xl mx-auto">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.3 }}
              className="rounded-xl bg-gray-50/50 p-6 sm:p-10 md:p-12 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800/80 shadow-md flex flex-col md:flex-row items-center gap-8 md:gap-12"
            >
              {/* Profile Image & Star Rating */}
              <div className="flex flex-col items-center shrink-0">
                <div className="relative h-24 w-24 overflow-hidden rounded-xl border-4 border-white dark:border-gray-700 shadow-md">
                  <img
                    src={activeTestimonial.image}
                    alt={activeTestimonial.name}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Visual Stars */}
                <div className="mt-4 flex gap-1 text-amber-500">
                  {Array.from({ length: activeTestimonial.rating }).map((_, i) => (
                    <LucideIcon key={i} name="Star" size={16} fill="currentColor" />
                  ))}
                </div>
              </div>

              {/* Review Text */}
              <div className="flex-1 flex flex-col justify-between text-center md:text-left">
                <div>
                  <LucideIcon name="Quote" className="text-blue-200 dark:text-gray-700 rotate-180 hidden sm:block mb-3" size={40} />
                  <p className="font-sans text-sm sm:text-base italic text-gray-600 dark:text-gray-300 leading-relaxed font-semibold">
                    "{activeTestimonial.review}"
                  </p>
                </div>

                <div className="mt-6 border-t border-gray-100 dark:border-gray-700/60 pt-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <div>
                    <h4 className="font-sans text-sm font-bold text-gray-900 dark:text-white">
                      {activeTestimonial.name}
                    </h4>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                      {activeTestimonial.designation} &bull; <strong className="text-gray-700 dark:text-gray-300 font-semibold">{activeTestimonial.company}</strong>
                    </p>
                  </div>

                  {/* Trust Badge */}
                  <span className="self-center sm:self-auto rounded bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800">
                    Verified Purchase
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls Indicators */}
          <div className="mt-8 flex justify-center items-center gap-4">
            <button
              onClick={handlePrev}
              className="rounded-md border border-gray-200 bg-white p-2.5 text-gray-600 hover:bg-gray-50 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 shadow-sm transition-all"
              aria-label="Previous Review"
            >
              <LucideIcon name="ArrowLeft" size={16} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS_DATA.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 transition-all duration-300 rounded ${
                    currentIndex === idx ? "w-8 bg-[#1565C0]" : "w-2 bg-gray-200 dark:bg-gray-700"
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="rounded-md border border-gray-200 bg-white p-2.5 text-gray-600 hover:bg-gray-50 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 shadow-sm transition-all"
              aria-label="Next Review"
            >
              <LucideIcon name="ArrowRight" size={16} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
