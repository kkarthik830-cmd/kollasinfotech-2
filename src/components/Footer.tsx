/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { COMPANY_INFO } from "../data";
import LucideIcon from "./LucideIcon";

export default function Footer() {
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.getElementById(href.slice(1));
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-400 py-16 dark:bg-gray-950 border-t border-gray-800 relative overflow-hidden">
      {/* Visual background grid decorative elements */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top footer deck */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-6">
            <a
              href="#home"
              onClick={(e) => handleAnchorClick(e, "#home")}
              className="inline-flex items-center gap-2"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1565C0] text-white shadow-lg">
                <LucideIcon name="Cpu" size={20} />
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-lg font-extrabold text-white tracking-tight">
                  Kollas<span className="text-[#FF6F00]">.</span>
                </span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-blue-400">
                  Infotech
                </span>
              </div>
            </a>
            
            <p className="text-xs leading-relaxed max-w-xs text-gray-500 font-semibold">
              Ambitious and fast-growing Indian technology startup dedicated to delivering premium, high-performance, and affordable corporate portals, Android/iOS mobile systems, and target-driven acquisition marketing pipelines.
            </p>

            {/* Social Icons Row */}
            <div className="flex items-center gap-3">
              {[
                { name: "Facebook", icon: "Facebook", url: COMPANY_INFO.socials.facebook },
                { name: "Twitter", icon: "Twitter", url: COMPANY_INFO.socials.twitter },
                { name: "Linkedin", icon: "Linkedin", url: COMPANY_INFO.socials.linkedin },
                { name: "Instagram", icon: "Instagram", url: COMPANY_INFO.socials.instagram },
                { name: "Github", icon: "Github", url: COMPANY_INFO.socials.github }
              ].map((soc) => (
                <a
                  key={soc.name}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 w-8 rounded bg-gray-800 text-gray-400 hover:text-white hover:bg-[#1565C0] flex items-center justify-center transition-all"
                  aria-label={`Visit our ${soc.name}`}
                >
                  <LucideIcon name={soc.icon} size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Sitemap Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Sitemap Links</h4>
            <ul className="space-y-2 text-xs font-bold">
              {[
                { label: "Home Base", href: "#home" },
                { label: "About Profile", href: "#about" },
                { label: "Services Provided", href: "#services" },
                { label: "Portfolio Studies", href: "#portfolio" },
                { label: "Technologies Tracked", href: "#technologies" },
                { label: "Our Core Process", href: "#process" }
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Services Directory */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Our Services</h4>
            <ul className="space-y-2 text-xs">
              {[
                "Website Development",
                "Android Application Dev",
                "Native iOS Application Dev",
                "Custom Software (ERP/CRM)",
                "Local SEO & Social Marketing",
                "Brand Graphic Designs"
              ].map((ser) => (
                <li key={ser} className="font-semibold">
                  <a href="#services" onClick={(e) => handleAnchorClick(e, "#services")} className="hover:text-amber-400 transition-colors">
                    {ser}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industry Portals */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">Industries</h4>
            <ul className="space-y-2 text-xs">
              {[
                "Education & Schools",
                "Hospitals & Healthcare",
                "E-Commerce & Retail",
                "Real Estate & Construction",
                "Restaurants & Hotels",
                "Startup MVP Prototyping"
              ].map((ind) => (
                <li key={ind} className="font-semibold">
                  <a href="#industries" onClick={(e) => handleAnchorClick(e, "#industries")} className="hover:text-emerald-400 transition-colors">
                    {ind}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Client Logo Slider (Infinite-feeling visual representation of brands serviced) */}
        <div className="border-t border-gray-800 py-8 text-center">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600 block mb-4">
            Trust Partners & Core Clients across India
          </span>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 hover:opacity-65 transition-opacity">
            {[
              { name: "CareOne Health", icon: "Activity" },
              { name: "Gurukul School", icon: "GraduationCap" },
              { name: "Vidyalaya Academics", icon: "BookOpen" },
              { name: "Sunderam Realities", icon: "Building" },
              { name: "AuraSpaces Builders", icon: "Hammer" },
              { name: "ZestyBites QSR", icon: "Utensils" }
            ].map((cl) => (
              <div key={cl.name} className="flex items-center gap-1.5 text-xs font-mono font-bold text-gray-500">
                <LucideIcon name={cl.icon} size={16} />
                <span>{cl.name.toUpperCase()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom copyright deck */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <div>
            <span className="text-gray-500">Copyright &copy; 2026 </span>
            <strong className="text-gray-300 font-bold">Kollas Infotech Private Limited.</strong> All Rights Reserved.
          </div>
          
          <div className="flex gap-4 font-bold">
            <a
              href="#contact"
              className="hover:text-[#1565C0] transition-colors"
            >
              Privacy Policy
            </a>
            <span>&bull;</span>
            <a
              href="#contact"
              className="hover:text-[#1565C0] transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
