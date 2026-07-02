/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { COMPANY_INFO } from "../data";
import LucideIcon from "./LucideIcon";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "general", message: "" });
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      return;
    }
    setSuccess(true);
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", phone: "", subject: "general", message: "" });
    setSuccess(false);
  };

  return (
    <section
      id="contact"
      className="bg-gray-50 py-20 dark:bg-gray-950 text-gray-900 dark:text-gray-100 relative overflow-hidden animate-fade-in"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-[2px] w-8 bg-[#FF6F00]" />
            <span className="text-[#FF6F00] font-bold text-xs uppercase tracking-widest">Contact Directory</span>
          </div>
          <h2 className="mt-2 font-sans text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-900 dark:text-white">
            Connect with Our Hyderabad Office
          </h2>
          <div className="mt-4 h-1 w-16 bg-gradient-to-r from-[#1565C0] to-[#FF6F00] mx-auto rounded-full" />
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
            Have a project concept or need custom software upgrades? Stop by our office in Santhosh Nagar, Hyderabad or drop us an instant mail.
          </p>
        </div>

        {/* Contact Layout (Grid: Info + Form) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start max-w-6xl mx-auto">
          
          {/* Company Info column */}
          <div className="lg:col-span-5">
            <div className="rounded-xl bg-white p-6 dark:bg-gray-800 border border-gray-100 dark:border-gray-700/60 shadow-sm space-y-6">
              <h3 className="font-sans text-lg font-bold text-gray-900 dark:text-white">Corporate HQ Details</h3>
              
              <div className="space-y-4">
                {/* Phone */}
                <div className="flex gap-4 items-start">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1565C0] dark:bg-blue-900/30 dark:text-blue-400">
                    <LucideIcon name="Phone" size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Phone Lines</h4>
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 mt-1">{COMPANY_INFO.phone}</p>
                    <p className="text-[10px] text-gray-500">Sales Hotline (Mon-Sat)</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4 items-start">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                    <LucideIcon name="Mail" size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email Communication</h4>
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 mt-1">{COMPANY_INFO.salesEmail}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{COMPANY_INFO.careersEmail} (Careers)</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4 items-start">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-[#2E7D32] dark:bg-emerald-900/30 dark:text-emerald-400">
                    <LucideIcon name="MapPin" size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Office Address</h4>
                    <p className="text-xs font-semibold text-gray-800 dark:text-gray-200 mt-1 leading-relaxed">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4 items-start">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
                    <LucideIcon name="Clock" size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Operational Hours</h4>
                    <p className="text-xs font-semibold text-gray-800 dark:text-gray-200 mt-1">{COMPANY_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-xl bg-white p-6 sm:p-8 dark:bg-gray-800 border border-gray-100 dark:border-gray-700/60 shadow-sm">
              
              {!success ? (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <h3 className="font-sans text-lg font-bold text-gray-900 dark:text-white mb-4">Send a Message</h3>
                  
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-xs shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                        placeholder="Karthik"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-xs shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                        placeholder="karthik@kollas.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                        Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-xs shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                        Inquiry Subject
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-xs shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                      >
                        <option value="general">General Corporate Inquiry</option>
                        <option value="web">Website Development Request</option>
                        <option value="mobile">Mobile Application Project</option>
                        <option value="erp">Custom Software ERP / CRM</option>
                        <option value="marketing">Digital Marketing / SEO campaign</option>
                        <option value="jobs">Partnerships & Careers</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Message / Requirements Outline
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-xs shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                      placeholder="Detail your requirements, project timelines, or custom ideas..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex justify-center items-center gap-2 rounded-md bg-[#1565C0] hover:bg-blue-700 py-3 text-xs font-bold text-white shadow-md transition-all hover:shadow-lg uppercase tracking-widest"
                  >
                    <span>Send Message</span>
                    <LucideIcon name="Check" size={14} />
                  </button>
                </form>
              ) : (
                <div className="text-center py-12">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mx-auto dark:bg-emerald-950/40 dark:text-emerald-400">
                    <LucideIcon name="CheckCircle" size={28} />
                  </div>
                  <h3 className="mt-4 text-xl font-bold">Inquiry Transmitted Successfully!</h3>
                  <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto font-semibold">
                    Excellent, <strong className="text-gray-950 dark:text-gray-100">{formData.name}</strong>. Your message regarding the <strong className="text-blue-600 dark:text-blue-400">{formData.subject.toUpperCase()}</strong> vertical has been securely logged.
                  </p>
                  <p className="mt-4 text-[10px] text-gray-400">
                    Our sales specialists at the HSR Layout corridor will verify your email and schedule a feedback call.
                  </p>
                  <button
                    onClick={resetForm}
                    className="mt-6 rounded-md border border-blue-600 px-5 py-1.5 text-xs font-bold text-blue-600 dark:border-blue-400 dark:text-blue-400"
                  >
                    Send Another Message
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
