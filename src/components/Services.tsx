/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES_DATA } from "../data";
import { ServiceItem } from "../types";
import LucideIcon from "./LucideIcon";

export default function Services() {
  const [activeTab, setActiveTab] = useState<"all" | "web" | "mobile" | "software" | "marketing" | "branding">("all");
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const filteredServices = activeTab === "all"
    ? SERVICES_DATA
    : SERVICES_DATA.filter((s) => s.category === activeTab);

  const tabs: { id: typeof activeTab; label: string }[] = [
    { id: "all", label: "All Services" },
    { id: "web", label: "Websites" },
    { id: "mobile", label: "Mobile Apps" },
    { id: "software", label: "ERP / Custom Software" },
    { id: "marketing", label: "Marketing & SEO" },
    { id: "branding", label: "Branding & Design" }
  ];

  return (
    <section
      id="services"
      className="bg-white py-20 dark:bg-gray-900 text-gray-900 dark:text-gray-100 relative"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-[2px] w-8 bg-[#FF6F00]" />
            <span className="text-[#FF6F00] font-bold text-xs uppercase tracking-widest">Our Expertise</span>
          </div>
          <h2 className="mt-2 font-sans text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-900 dark:text-white">
            High-Performance Digital Engineering
          </h2>
          <div className="mt-4 h-1 w-16 bg-gradient-to-r from-[#1565C0] to-[#FF6F00] mx-auto rounded-full" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
            From single high-converting landing pages to secure enterprise school/hospital ERP platforms and target-driven Facebook/Google acquisition pipelines.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-md px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-[#1565C0] text-white shadow-md shadow-blue-600/10"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={service.id}
                onClick={() => setSelectedService(service)}
                className="group cursor-pointer rounded-xl bg-gray-50/50 p-6 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800 hover:border-[#1565C0]/40 dark:hover:border-[#1565C0]/40 hover:bg-white dark:hover:bg-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Icon & Popular Badge */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-[#1565C0] dark:bg-blue-900/40 dark:text-blue-400 group-hover:bg-[#1565C0] group-hover:text-white transition-colors duration-300 shadow-sm">
                      <LucideIcon name={service.iconName} size={22} />
                    </div>
                    {service.popular && (
                      <span className="rounded bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-[#FF6F00]/20 dark:text-[#FF6F00]">
                        Most Demanded
                      </span>
                    )}
                  </div>

                  <h3 className="font-sans text-lg font-bold text-gray-900 dark:text-white group-hover:text-[#1565C0] dark:group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3 font-semibold">
                    {service.description}
                  </p>
                </div>

                {/* Subservice previews */}
                <div className="mt-6 border-t border-gray-100 dark:border-gray-700/60 pt-4 flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Services Include:
                  </span>
                  <div className="space-y-1">
                    {service.subServices.slice(0, 3).map((sub, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-[11px] text-gray-600 dark:text-gray-300 font-medium">
                        <span className="h-1 w-1 rounded-full bg-amber-500 shrink-0" />
                        <span className="truncate">{sub}</span>
                      </div>
                    ))}
                    {service.subServices.length > 3 && (
                      <span className="text-[10px] text-blue-600 dark:text-blue-400 font-bold block mt-1">
                        + {service.subServices.length - 3} more. Click to view all.
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Banner Quote Trigger */}
        <div className="mt-16 text-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white shadow-xl max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-left">
            <h3 className="text-xl font-bold font-sans">Have a unique business requirement?</h3>
            <p className="text-sm text-blue-100 mt-1">Our technical consultants will draw up a complete roadmap and custom estimation for your project.</p>
          </div>
          <button
            onClick={() => setSelectedService(SERVICES_DATA[0])}
            className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-600 hover:bg-blue-50 shadow-md shrink-0 transition-transform hover:scale-105"
          >
            Custom Consult
          </button>
        </div>

      </div>

      {/* Service Details Drawer/Modal Overlay */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedService(null)}
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 rounded-full p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
              >
                <LucideIcon name="X" size={20} />
              </button>

              {/* Icon & Title */}
              <div className="flex items-center gap-4 mb-4 border-b border-gray-100 dark:border-gray-700 pb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400 shadow-md">
                  <LucideIcon name={selectedService.iconName} size={24} />
                </div>
                <div>
                  <h3 className="font-sans text-xl font-bold text-gray-900 dark:text-white">
                    {selectedService.title}
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                    Category: {selectedService.category.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Core Description */}
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                {selectedService.description}
              </p>

              {/* Sub-services Scroll Area */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                  Complete Sub-Service Capabilities
                </h4>
                <div className="max-h-60 overflow-y-auto space-y-2 pr-2 scrollbar-thin scrollbar-thumb-gray-200">
                  {selectedService.subServices.map((sub, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl bg-gray-50 p-3 text-xs font-semibold text-gray-700 dark:bg-gray-700/40 dark:text-gray-300 border border-gray-100 dark:border-gray-700/50"
                    >
                      <LucideIcon name="CheckCircle" className="text-emerald-500 mt-0.5 shrink-0" size={14} />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer CTA */}
              <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-end gap-3">
                <button
                  onClick={() => setSelectedService(null)}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-xs font-semibold hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setSelectedService(null);
                    // Open cost calculator (will trigger naturally if modal hooks are globally shared)
                    const el = document.getElementById("close-quote-modal");
                    if (!el) {
                      // Trigger click via simulated app event if needed, but App.tsx state handles it!
                      const quoteBtn = document.getElementById("theme-toggle-desktop")?.nextElementSibling;
                      if (quoteBtn instanceof HTMLButtonElement) quoteBtn.click();
                    }
                  }}
                  className="rounded-lg bg-gradient-to-r from-blue-600 to-amber-500 px-5 py-2 text-xs font-bold text-white shadow-md"
                >
                  Inquire pricing
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
