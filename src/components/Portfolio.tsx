/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PORTFOLIO_DATA } from "../data";
import LucideIcon from "./LucideIcon";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<"all" | "web" | "mobile" | "software" | "marketing">("all");

  const filteredPortfolio = activeCategory === "all"
    ? PORTFOLIO_DATA
    : PORTFOLIO_DATA.filter((p) => p.category === activeCategory);

  const categories: { id: typeof activeCategory; label: string }[] = [
    { id: "all", label: "All Work" },
    { id: "web", label: "Websites & Portals" },
    { id: "mobile", label: "Mobile Applications" },
    { id: "software", label: "ERPs & Custom Software" },
    { id: "marketing", label: "Growth Campaigns" }
  ];

  return (
    <section
      id="portfolio"
      className="bg-gray-50 py-20 dark:bg-gray-950 text-gray-900 dark:text-gray-100 relative"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-[2px] w-8 bg-[#FF6F00]" />
            <span className="text-[#FF6F00] font-bold text-xs uppercase tracking-widest">Our Case Studies</span>
          </div>
          <h2 className="mt-2 font-sans text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-900 dark:text-white">
            Digital Products Driving Business Growth
          </h2>
          <div className="mt-4 h-1 w-16 bg-gradient-to-r from-[#1565C0] to-[#FF6F00] mx-auto rounded-full" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
            Explore our diverse collection of high-performance websites, native and cross-platform mobile apps, and enterprise management tools launched for Indian businesses.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-md px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-[#1565C0] text-white shadow-md shadow-blue-600/10"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredPortfolio.map((project, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                key={project.id}
                className="group overflow-hidden rounded-xl bg-white shadow-md dark:bg-gray-800 border border-gray-100 dark:border-gray-700/60 flex flex-col justify-between"
              >
                {/* Image Container with Hover Overlay */}
                <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category Pill Over Image */}
                  <span className="absolute top-4 left-4 rounded bg-black/70 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white backdrop-blur-xs">
                    {project.category === "web" && "Website"}
                    {project.category === "mobile" && "Mobile App"}
                    {project.category === "software" && "Enterprise ERP"}
                    {project.category === "marketing" && "Digital Marketing"}
                  </span>
                </div>

                {/* Info Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#1565C0] dark:text-blue-400">
                      Client: {project.clientType}
                    </span>
                    <h3 className="mt-2 font-sans text-base sm:text-lg font-bold text-gray-900 dark:text-white leading-snug group-hover:text-[#1565C0] dark:group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-semibold">
                      {project.description}
                    </p>
                  </div>

                  {/* Framework/Stack Badges */}
                  <div className="mt-6 border-t border-gray-50 dark:border-gray-700 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-gray-100 px-2.5 py-1 text-[10px] font-semibold text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
