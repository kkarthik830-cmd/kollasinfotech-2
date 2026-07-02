/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import LucideIcon from "./LucideIcon";

const VALUES = [
  {
    title: "Customer First",
    desc: "We align our development schedules completely with our clients' business goals, maintaining instant support pipelines.",
    icon: "Smile",
    color: "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
  },
  {
    title: "Continuous Innovation",
    desc: "We integrate modern framework enhancements, fast APIs, and responsive design systems to keep you ahead of competitors.",
    icon: "Zap",
    color: "bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
  },
  {
    title: "Premium Quality",
    desc: "Every line of code undergoes automated syntax audits and responsive checks across major viewports.",
    icon: "CheckCircle",
    color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
  },
  {
    title: "Full Transparency",
    desc: "No fine prints, no unexpected costs. We report real-time sprint updates and billing milestones with crystal-clear logs.",
    icon: "MessageSquare",
    color: "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400"
  },
  {
    title: "Iron Commitment",
    desc: "We are dedicated to launching products strictly on schedule, backing each project with extensive post-deployment technical support.",
    icon: "Briefcase",
    color: "bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
  }
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-gray-50 py-20 dark:bg-gray-950 text-gray-900 dark:text-gray-100 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-[2px] w-8 bg-[#FF6F00]" />
            <span className="text-[#FF6F00] font-bold text-xs uppercase tracking-widest">Who We Are</span>
          </div>
          <h2 className="mt-2 font-sans text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-900 dark:text-white">
            Driven by Tech, Devoted to Your Growth
          </h2>
          <div className="mt-4 h-1 w-16 bg-gradient-to-r from-[#1565C0] to-[#FF6F00] mx-auto rounded-full" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400 leading-relaxed">
            Kollas Infotech is a fast-growing, full-service technology and digital marketing startup headquartered in Bengaluru, India. We are built on the principles of trust, affordability, and elite software engineering.
          </p>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 mb-16">
          
          {/* Mission Card */}
          <motion.div
            whileHover={{ y: -5 }}
            className="rounded-2xl bg-white p-8 shadow-md dark:bg-gray-800 border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400">
              <LucideIcon name="Compass" size={24} />
            </div>
            <div>
              <h3 className="font-sans text-xl font-bold text-gray-900 dark:text-white mb-2">Our Mission</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                To democratize enterprise-grade software and result-driven marketing for small businesses, startups, educational institutions, and healthcare groups. We aim to deliver incredibly robust and affordable digital pathways that solve real operational bottlenecks.
              </p>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            whileHover={{ y: -5 }}
            className="rounded-2xl bg-white p-8 shadow-md dark:bg-gray-800 border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400">
              <LucideIcon name="Globe" size={24} />
            </div>
            <div>
              <h3 className="font-sans text-xl font-bold text-gray-900 dark:text-white mb-2">Our Vision</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                To stand as India's most trusted partner for end-to-end B2B and B2C digital transformation. We envision a future where cutting-edge technology works in perfect harmony with business goals, fostering jobs and powering sustainable economic growth.
              </p>
            </div>
          </motion.div>

        </div>

        {/* Values Block */}
        <div>
          <h3 className="text-center font-sans text-2xl font-bold text-gray-900 dark:text-white mb-10">
            Our Core Values
          </h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map((val) => (
              <motion.div
                key={val.title}
                whileHover={{ scale: 1.02 }}
                className="rounded-xl bg-white p-5 shadow-sm dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-center flex flex-col items-center"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl mb-4 ${val.color}`}>
                  <LucideIcon name={val.icon} size={22} />
                </div>
                <h4 className="font-sans text-sm font-bold text-gray-900 dark:text-white mb-2">
                  {val.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  {val.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
