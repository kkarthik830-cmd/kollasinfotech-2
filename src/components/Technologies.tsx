/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TECHNOLOGIES_DATA } from "../data";
import LucideIcon from "./LucideIcon";

export default function Technologies() {
  const [activeCategory, setActiveCategory] = useState<"all" | "frontend" | "mobile" | "backend_db" | "tools_design">("all");

  const filteredTech = activeCategory === "all"
    ? TECHNOLOGIES_DATA
    : TECHNOLOGIES_DATA.filter((t) => t.category === activeCategory);

  const categories: { id: typeof activeCategory; label: string }[] = [
    { id: "all", label: "All Stack" },
    { id: "frontend", label: "Frontend" },
    { id: "mobile", label: "Mobile Apps" },
    { id: "backend_db", label: "Backend & Databases" },
    { id: "tools_design", label: "Tools & Design" }
  ];

  return (
    <section
      id="technologies"
      className="bg-white py-20 dark:bg-gray-900 text-gray-900 dark:text-gray-100 relative"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-[2px] w-8 bg-[#FF6F00]" />
            <span className="text-[#FF6F00] font-bold text-xs uppercase tracking-widest">Our Stack</span>
          </div>
          <h2 className="mt-2 font-sans text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-900 dark:text-white">
            Modern Technologies We Master
          </h2>
          <div className="mt-4 h-1 w-16 bg-gradient-to-r from-[#1565C0] to-[#FF6F00] mx-auto rounded-full" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
            We build exclusively using industry-standard, high-performance technology. No legacy bottlenecks, no outdated frameworks.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-3xl mx-auto">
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

        {/* Tech Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          <AnimatePresence mode="popLayout">
            {filteredTech.map((tech) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                key={tech.name}
                className="rounded-xl bg-gray-50/50 p-5 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800/85 hover:bg-white dark:hover:bg-gray-800 hover:shadow-md transition-all flex flex-col justify-between h-36 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#1565C0] dark:bg-blue-950/40 dark:text-blue-400 group-hover:bg-[#1565C0] group-hover:text-white transition-colors shadow-sm">
                    <LucideIcon name={tech.iconName} size={20} />
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 font-mono">
                    {tech.rating}%
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-sans text-xs sm:text-sm font-bold text-gray-900 dark:text-white">
                    {tech.name}
                  </h3>
                  
                  {/* Proficency Progress Bar */}
                  <div className="mt-2 h-1 w-full rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${tech.rating}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                      className="h-1 rounded-full bg-gradient-to-r from-[#1565C0] to-[#FF6F00]"
                    />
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
