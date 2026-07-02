/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { BLOGS_DATA } from "../data";
import LucideIcon from "./LucideIcon";

export default function Blog() {
  return (
    <section
      id="blog"
      className="bg-gray-50 py-20 dark:bg-gray-950 text-gray-900 dark:text-gray-100 relative"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-[2px] w-8 bg-[#FF6F00]" />
            <span className="text-[#FF6F00] font-bold text-xs uppercase tracking-widest">Our Insights</span>
          </div>
          <h2 className="mt-2 font-sans text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-900 dark:text-white">
            Tech Tips & Business Growth Knowledge
          </h2>
          <div className="mt-4 h-1 w-16 bg-gradient-to-r from-[#1565C0] to-[#FF6F00] mx-auto rounded-full" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
            Stay updated with our latest analytical pieces covering mobile app frameworks, local search optimizations, and operational software guidelines for corporate enterprises.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {BLOGS_DATA.map((post, idx) => (
            <motion.article
              whileHover={{ y: -5 }}
              key={post.id}
              className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md dark:bg-gray-800 border border-gray-100 dark:border-gray-700/60"
            >
              {/* Header Image */}
              <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-4 left-4 rounded bg-[#1565C0] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  {post.category}
                </span>
              </div>

              {/* Text Area */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Meta (Date, Read Time) */}
                  <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wide text-gray-400 mb-3">
                    <span className="flex items-center gap-1">
                      <LucideIcon name="Calendar" size={12} />
                      {post.date}
                    </span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1">
                      <LucideIcon name="Clock" size={12} />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-sans text-base sm:text-lg font-bold text-gray-900 dark:text-white leading-snug hover:text-[#1565C0] dark:hover:text-blue-400 transition-colors">
                    <a href="#blog-article-placeholder" onClick={(e) => e.preventDefault()}>
                      {post.title}
                    </a>
                  </h3>
                  
                  <p className="mt-3 text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3 font-semibold">
                    {post.excerpt}
                  </p>
                </div>

                {/* Footer Author & Action */}
                <div className="mt-6 border-t border-gray-50 dark:border-gray-700/60 pt-4 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-gray-400">
                    By {post.author}
                  </span>
                  <a
                    href="#blog"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                    className="flex items-center gap-1 text-[11px] font-extrabold text-[#1565C0] dark:text-blue-400 hover:gap-2 transition-all uppercase tracking-wider"
                  >
                    Read article
                    <LucideIcon name="ArrowRight" size={12} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
