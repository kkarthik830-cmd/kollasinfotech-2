/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { PROCESS_DATA } from "../data";
import LucideIcon from "./LucideIcon";

export default function Process() {
  return (
    <section
      id="process"
      className="bg-white py-20 dark:bg-gray-900 text-gray-900 dark:text-gray-100 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 animate-fade-in">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-[2px] w-8 bg-[#FF6F00]" />
            <span className="text-[#FF6F00] font-bold text-xs uppercase tracking-widest">Our Method</span>
          </div>
          <h2 className="mt-2 font-sans text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-900 dark:text-white">
            The Blueprint of Successful Delivery
          </h2>
          <div className="mt-4 h-1 w-16 bg-gradient-to-r from-[#1565C0] to-[#FF6F00] mx-auto rounded-full" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
            A standardized, milestone-driven workflow ensuring total visibility, zero budget overruns, and predictable, top-tier deployments.
          </p>
        </div>

        {/* Process Steps (Vertical/Horizontal timeline depending on screen) */}
        <div className="relative border-l-2 border-dashed border-gray-200 dark:border-gray-700 max-w-4xl mx-auto pl-6 sm:pl-10 space-y-12">
          {PROCESS_DATA.map((step, idx) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              key={step.step}
              className="relative group"
            >
              {/* Bullet indicator */}
              <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-[#1565C0] text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/20 group-hover:bg-[#FF6F00] transition-colors duration-300">
                {step.step}
              </div>

              {/* Card Container */}
              <div className="rounded-xl bg-gray-50/50 p-6 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800/80 hover:border-[#1565C0]/20 hover:bg-white dark:hover:bg-gray-800/80 shadow-sm transition-all duration-300">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
                  <h3 className="font-sans text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                    {step.title}
                  </h3>
                  <span className="rounded bg-blue-50 px-3 py-1 text-[10px] font-bold tracking-wider uppercase text-[#1565C0] dark:bg-blue-900/40 dark:text-blue-300">
                    {step.duration}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
