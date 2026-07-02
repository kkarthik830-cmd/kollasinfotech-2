/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import LucideIcon from "./LucideIcon";

const INDUSTRIES_LIST = [
  { id: "edu", name: "Education & Academics", icon: "GraduationCap", desc: "School portals, e-learning apps, admission trackers, and robust billing ERPs." },
  { id: "health", name: "Healthcare & Hospitals", icon: "Activity", desc: "Clinic appointment systems, diagnostic reports, and patient EMR databases." },
  { id: "retail", name: "Retail & E-commerce", icon: "ShoppingBag", desc: "Custom digital shops, payment hubs, and automated stock catalogs." },
  { id: "constr", name: "Construction & Builders", icon: "Hammer", desc: "Project progress logs, materials trackers, and labor dispatch reports." },
  { id: "realestate", name: "Real Estate & Housing", icon: "Building", desc: "Premium listing directories, CRM systems, and virtual site tour pipelines." },
  { id: "rest", name: "Restaurants & Diners", icon: "Utensils", desc: "QR digital dining menus, direct orders management, and guest receipts." },
  { id: "hotel", name: "Hotels & Hospitality", icon: "Bed", desc: "Room booking systems, check-in software, and guest relation pipelines." },
  { id: "travel", name: "Travel & Leisure", icon: "Compass", desc: "Itinerary planning charts, local guide logs, and ticket booking links." },
  { id: "fin", name: "Finance & Accounts", icon: "DollarSign", desc: "Personal wealth estimators, GST ledger logs, and billing calculators." },
  { id: "mfg", name: "Manufacturing Lines", icon: "Factory", desc: "Supply chain visualizers, asset tags, and performance graphs." },
  { id: "auto", name: "Automobile & Garages", icon: "Car", desc: "Vehicle listing boards, servicing slot bookings, and parts inventory." },
  { id: "ngo", name: "NGOs & Non-Profits", icon: "Heart", desc: "Donation landing pages, cause visual trackers, and volunteer registrations." },
  { id: "gov", name: "Government Divisions", icon: "ShieldAlert", desc: "Public service portals, grievance logs, and official announcements." },
  { id: "startup", name: "Startups & Disruptors", icon: "Zap", desc: "Rapid MVP modules, scalable web layouts, and growth tracking dashboards." }
];

export default function Industries() {
  return (
    <section
      id="industries"
      className="bg-gray-50 py-20 dark:bg-gray-950 text-gray-900 dark:text-gray-100 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-[2px] w-8 bg-[#FF6F00]" />
            <span className="text-[#FF6F00] font-bold text-xs uppercase tracking-widest">Sectors We Support</span>
          </div>
          <h2 className="mt-2 font-sans text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-900 dark:text-white">
            Tailored Systems for Every Industry Vertical
          </h2>
          <div className="mt-4 h-1 w-16 bg-gradient-to-r from-[#1565C0] to-[#FF6F00] mx-auto rounded-full" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
            We do not believe in one-size-fits-all. Our engineers build custom features matching the operational workflows of diverse business spaces in India and abroad.
          </p>
        </div>

        {/* Industries Bento/Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {INDUSTRIES_LIST.map((ind, idx) => (
            <motion.div
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.2 }}
              key={ind.id}
              className="rounded-xl bg-white p-5 shadow-sm hover:shadow-md dark:bg-gray-800 border border-gray-100 dark:border-gray-700/60 flex flex-col gap-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[#2E7D32] dark:bg-emerald-950/40 dark:text-emerald-400 shadow-inner">
                <LucideIcon name={ind.icon} size={20} />
              </div>
              <div>
                <h3 className="font-sans text-sm font-bold text-gray-900 dark:text-white">
                  {ind.name}
                </h3>
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  {ind.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
