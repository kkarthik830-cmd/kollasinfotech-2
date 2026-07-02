/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { WHY_CHOOSE_US } from "../data";
import LucideIcon from "./LucideIcon";

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="bg-gray-50 py-20 dark:bg-gray-950 text-gray-900 dark:text-gray-100 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-[2px] w-8 bg-[#FF6F00]" />
            <span className="text-[#FF6F00] font-bold text-xs uppercase tracking-widest">Our Edge</span>
          </div>
          <h2 className="mt-2 font-sans text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-900 dark:text-white">
            Why Modern Businesses Partner with Us
          </h2>
          <div className="mt-4 h-1 w-16 bg-gradient-to-r from-[#1565C0] to-[#FF6F00] mx-auto rounded-full" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
            We merge global UI/UX engineering benchmarks with a deep, intuitive understanding of Indian cost structures and mobile ecosystem preferences.
          </p>
        </div>

        {/* Why Choose Us Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {WHY_CHOOSE_US.map((item, idx) => {
            // Give specific icons standard fallbacks
            let iconKey = item.iconName;
            if (iconKey === "IndianRupee") iconKey = "IndianRupee";
            if (iconKey === "ShieldAlert") iconKey = "Shield"; // Safe fallback to avoid any missing mapping

            return (
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                key={item.id}
                className="rounded-xl bg-white p-5 shadow-sm hover:shadow-md dark:bg-gray-800 border border-gray-100 dark:border-gray-700/60 flex flex-col gap-4 text-center items-center justify-between"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[#1565C0] dark:bg-blue-950/40 dark:text-blue-400 shadow-inner">
                  <LucideIcon name={iconKey} size={20} />
                </div>
                <div>
                  <h3 className="font-sans text-xs sm:text-sm font-bold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Call-to-Action Card */}
        <div className="mt-16 bg-white dark:bg-gray-800 rounded-xl p-6 sm:p-8 border border-gray-100 dark:border-gray-700 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 text-[#2E7D32] dark:bg-emerald-950/40 dark:text-emerald-400 shrink-0">
              <LucideIcon name="ShieldCheck" size={24} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-white">Ready to experience the Kollas difference?</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Let's schedule a free 30-minute consultation call with our team.</p>
            </div>
          </div>
          <a
            href="#contact"
            className="rounded-md bg-gradient-to-r from-[#1565C0] to-[#FF6F00] px-6 py-3 text-xs font-bold text-white hover:opacity-90 shrink-0 transition-transform hover:scale-105"
          >
            Schedule Consultation
          </a>
        </div>

      </div>
    </section>
  );
}
