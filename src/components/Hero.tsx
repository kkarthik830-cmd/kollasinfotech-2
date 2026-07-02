/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import LucideIcon from "./LucideIcon";

interface HeroProps {
  onOpenQuote: () => void;
}

const STATS = [
  { value: "100+", label: "Projects Completed", icon: "CheckCircle", color: "text-blue-600 dark:text-blue-400" },
  { value: "50+", label: "Happy Clients", icon: "Smile", color: "text-amber-500 dark:text-amber-400" },
  { value: "10+", label: "Expert Team Members", icon: "Users", color: "text-emerald-600 dark:text-emerald-400" },
  { value: "5+", label: "Years of Experience", icon: "Clock", color: "text-indigo-600 dark:text-indigo-400" }
];

export default function Hero({ onOpenQuote }: HeroProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8F9FA] dark:bg-gray-950 pt-28 pb-16 lg:pt-36 lg:pb-24 text-gray-900 dark:text-gray-100"
    >
      {/* Abstract Tech Shapes - Geometric Balance Theme */}
      <div className="absolute inset-0 opacity-10 dark:opacity-5 pointer-events-none overflow-hidden">
        <div className="absolute top-10 right-10 w-64 h-64 border-8 border-[#1565C0] rounded-full" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-[#FF6F00] rounded-2xl rotate-12" />
        <div className="absolute top-1/2 left-1/4 w-32 h-32 border-4 border-[#2E7D32] rotate-45" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="mb-4 flex items-center gap-2">
              <span className="h-[2px] w-8 bg-[#FF6F00]" />
              <span className="text-[#FF6F00] font-bold text-xs uppercase tracking-widest">
                India's Leading Startup Partner
              </span>
            </div>

            <h2 className="font-sans text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.1] mb-6">
              Building <span className="text-[#1565C0] dark:text-blue-400">Smart Digital</span> Solutions for Modern Businesses
            </h2>

            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-xl leading-relaxed">
              Kollas Infotech helps businesses grow with professional corporate websites, robust Android & iOS mobile applications, custom ERP/CRM software, and result-driven marketing pipelines.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onOpenQuote}
                className="px-8 py-4 bg-[#1565C0] text-white font-bold rounded-lg shadow-xl flex items-center gap-2 group hover:scale-105 transition-all cursor-pointer"
              >
                <span>Start Your Project</span>
                <LucideIcon name="ArrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
              
              <button
                onClick={() => scrollToSection("services")}
                className="px-8 py-4 bg-white dark:bg-gray-800 border-2 border-[#1565C0] text-[#1565C0] dark:text-blue-400 dark:border-blue-400 font-bold rounded-lg hover:bg-blue-50 dark:hover:bg-gray-900 transition-all cursor-pointer"
              >
                Our Services
              </button>
            </div>

            {/* Integrated Quick Credentials Badge Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-1.5">
                <LucideIcon name="Shield" className="text-[#2E7D32]" size={15} />
                <span className="font-semibold">GST Registered Startup</span>
              </div>
              <div className="flex items-center gap-1.5">
                <LucideIcon name="CheckCircle" className="text-[#1565C0]" size={15} />
                <span className="font-semibold">Transparent Quotations</span>
              </div>
              <div className="flex items-center gap-1.5">
                <LucideIcon name="Clock" className="text-[#FF6F00]" size={15} />
                <span className="font-semibold">Milestone-Based Delivery</span>
              </div>
            </div>
          </motion.div>

          {/* Visual Composition (Geometric Balance) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative flex items-center justify-center min-h-[420px] py-10"
          >
            {/* Dashboard Mockup Card */}
            <div className="relative z-20 w-full max-w-[390px] bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-5 border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="h-2 w-24 bg-gray-100 dark:bg-gray-700 rounded-full" />
              </div>
              
              <div className="space-y-4">
                {/* Dynamic Image frame integrated beautifully */}
                <div className="h-44 rounded-lg overflow-hidden relative group">
                  <img
                    src="/src/assets/images/indian_tech_developers_1782990244704.jpg"
                    alt="Indian Software Professionals Working Together"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                    <span className="text-[10px] bg-[#1565C0] text-white px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                      HSR Startup Hub
                    </span>
                  </div>
                </div>

                {/* Sub-mockup visual grid */}
                <div className="flex gap-3">
                  <div className="h-10 w-full bg-gray-50 dark:bg-gray-900 rounded border border-gray-100 dark:border-gray-800 p-2 flex items-center justify-between">
                    <span className="text-[9px] font-bold text-gray-400 uppercase">Speed Index</span>
                    <span className="text-[10px] font-extrabold text-[#2E7D32]">0.4s (A+)</span>
                  </div>
                  <div className="h-10 w-full bg-gray-50 dark:bg-gray-900 rounded border border-gray-100 dark:border-gray-800 p-2 flex items-center justify-between">
                    <span className="text-[9px] font-bold text-gray-400 uppercase">Uptime</span>
                    <span className="text-[10px] font-extrabold text-[#1565C0]">99.99%</span>
                  </div>
                </div>

                <div className="h-3 w-2/3 bg-gray-100 dark:bg-gray-700 rounded-full" />
                <div className="h-3 w-full bg-gray-50 dark:bg-gray-900 rounded-full text-[9px] px-2 flex items-center justify-between text-gray-400 font-mono">
                  <span>SSL SECURED GATEWAY</span>
                  <span className="text-[#2E7D32]">● ACTIVE</span>
                </div>
              </div>
            </div>

            {/* Smartphone Mockup Overlay - Absolute positioned */}
            <div className="absolute -bottom-6 -right-2 z-30 w-44 h-72 bg-[#1F2937] rounded-[28px] border-[5px] border-gray-800 shadow-2xl p-1.5 hidden sm:block">
              <div className="w-12 h-1 bg-gray-700 rounded-full mx-auto my-1.5" />
              <div className="w-full h-full bg-[#1565C0] rounded-[22px] p-3 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/10 rounded-full" />
                <div className="text-white">
                  <span className="text-[8px] font-bold tracking-widest uppercase opacity-75">Kollas Core</span>
                  <div className="text-xs font-black mt-1">App Engine</div>
                  <div className="w-6 h-0.5 bg-[#FF6F00] mt-1" />
                </div>
                
                <div className="space-y-1.5">
                  <div className="bg-white/15 backdrop-blur-sm p-1.5 rounded-md text-[9px] text-white flex items-center gap-1.5">
                    <LucideIcon name="Cpu" size={10} className="text-amber-400" />
                    <span>Real-time Sync</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="h-7 bg-white/10 rounded-md flex items-center justify-center text-[8px] text-white font-bold">iOS</div>
                    <div className="h-7 bg-white/10 rounded-md flex items-center justify-center text-[8px] text-white font-bold">Android</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Statistics Bar (Geometric grid with sharp contrast) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 sm:mt-24 rounded-xl bg-white dark:bg-gray-800 p-6 shadow-xl border border-gray-100 dark:border-gray-700 grid grid-cols-2 gap-6 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-100 dark:divide-gray-700 text-center"
        >
          {[
            { value: "100+", label: "Projects Completed", icon: "CheckCircle", color: "text-[#1565C0]" },
            { value: "50+", label: "Happy Clients Across India", icon: "Smile", color: "text-[#2E7D32]" },
            { value: "10+", label: "Expert Team Members", icon: "Users", color: "text-[#FF6F00]" },
            { value: "5+", label: "Years of Service", icon: "Award", color: "text-purple-600" }
          ].map((stat, i) => (
            <div key={stat.label} className={`flex flex-col items-center justify-center px-4 ${i > 0 ? "pt-6 md:pt-0" : ""} ${i === 1 ? "pt-6 sm:pt-0 md:pt-0" : ""}`}>
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gray-50 dark:bg-gray-900/50 mb-3 ${stat.color}`}>
                <LucideIcon name={stat.icon} size={20} />
              </div>
              <div className="text-3xl font-extrabold font-sans text-gray-900 dark:text-white">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-gray-500 dark:text-gray-400">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
