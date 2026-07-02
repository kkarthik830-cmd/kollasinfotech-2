/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import LucideIcon from "./LucideIcon";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface QuoteFormState {
  projectType: string;
  scope: string;
  timeline: string;
  name: string;
  email: string;
  phone: string;
  companyName: string;
  message: string;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<QuoteFormState>({
    projectType: "web-dev",
    scope: "standard",
    timeline: "standard",
    name: "",
    email: "",
    phone: "",
    companyName: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  // Pricing engine for realistic estimates based on Indian startup norms
  const calculateEstimate = () => {
    let minPrice = 25000;
    let maxPrice = 45000;
    let duration = "2-3 weeks";

    // Project Type Weights
    switch (formData.projectType) {
      case "web-dev":
        minPrice = 25000;
        maxPrice = 55000;
        duration = "3-4 weeks";
        break;
      case "android-dev":
      case "ios-dev":
        minPrice = 60000;
        maxPrice = 120000;
        duration = "6-8 weeks";
        break;
      case "custom-software":
        minPrice = 80000;
        maxPrice = 250000;
        duration = "8-12 weeks";
        break;
      case "digital-marketing":
        minPrice = 15000;
        maxPrice = 35000;
        duration = "1 month (retainer)";
        break;
      case "branding-design":
        minPrice = 12000;
        maxPrice = 30000;
        duration = "1-2 weeks";
        break;
    }

    // Scope Multipliers
    if (formData.scope === "mvp") {
      minPrice *= 0.75;
      maxPrice *= 0.8;
      duration = "2-3 weeks";
    } else if (formData.scope === "enterprise") {
      minPrice *= 1.8;
      maxPrice *= 2.2;
      duration = "12-16 weeks";
    }

    // Timeline Multipliers (Fast delivery costs slightly more)
    if (formData.timeline === "fast") {
      minPrice *= 1.25;
      maxPrice *= 1.25;
    }

    return {
      min: Math.round(minPrice / 1000) * 1000,
      max: Math.round(maxPrice / 1000) * 1000,
      duration
    };
  };

  const estimate = calculateEstimate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setStep(1);
    setFormData({
      projectType: "web-dev",
      scope: "standard",
      timeline: "standard",
      name: "",
      email: "",
      phone: "",
      companyName: "",
      message: ""
    });
    setSubmitted(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative z-10 w-full max-w-2xl overflow-hidden rounded-xl bg-white p-6 shadow-2xl dark:bg-gray-800 text-gray-900 dark:text-gray-100"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 rounded-full p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
            id="close-quote-modal"
          >
            <LucideIcon name="X" size={24} />
          </button>

          {!submitted ? (
            <div>
              {/* Header */}
              <div className="mb-6">
                <span className="inline-block rounded bg-blue-100 px-3 py-1 text-xs font-bold text-[#1565C0] dark:bg-blue-900/30 dark:text-blue-400">
                  Step {step} of 3
                </span>
                <h3 className="mt-2 text-2xl font-bold font-sans">
                  {step === 1 && "What are we building today?"}
                  {step === 2 && "Scale & Expected Timeline"}
                  {step === 3 && "Where should we send your custom quote?"}
                </h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 font-semibold">
                  Fill in the details to receive an instant projection and connect with our team.
                </p>
              </div>

              {/* Progress Bar */}
              <div className="mb-6 h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-700">
                <div
                  className="h-1.5 rounded-full bg-gradient-to-r from-[#1565C0] to-[#FF6F00] transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>

              {/* Steps Content */}
              <form onSubmit={handleFormSubmit}>
                {step === 1 && (
                  <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Select Primary Service
                    </label>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {[
                        { id: "web-dev", label: "Web Development", icon: "Globe" },
                        { id: "android-dev", label: "Android App Development", icon: "Smartphone" },
                        { id: "ios-dev", label: "iOS App Development", icon: "Apple" },
                        { id: "custom-software", label: "Custom Software (ERP/CRM)", icon: "Cpu" },
                        { id: "digital-marketing", label: "Digital Marketing & SEO", icon: "Megaphone" },
                        { id: "branding-design", label: "Branding & Graphic Design", icon: "Palette" }
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, projectType: item.id }))}
                          className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                            formData.projectType === item.id
                              ? "border-[#1565C0] bg-blue-50/50 text-blue-900 dark:border-blue-400 dark:bg-blue-900/20 dark:text-blue-100"
                              : "border-gray-200 bg-white hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700/50"
                          }`}
                        >
                          <LucideIcon
                            name={item.icon}
                            className={formData.projectType === item.id ? "text-[#1565C0] dark:text-blue-400" : "text-gray-400"}
                            size={20}
                          />
                          <span className="font-medium text-sm">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    {/* Project Scale */}
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Project Complexity & Scale
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { id: "mvp", label: "Startup MVP", desc: "Basic core features" },
                          { id: "standard", label: "Standard Business", desc: "Most popular choice" },
                          { id: "enterprise", label: "Enterprise Scale", desc: "Complex, highly secure" }
                        ].map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, scope: item.id }))}
                            className={`rounded-xl border p-3 text-center transition-all ${
                              formData.scope === item.id
                                ? "border-[#FF6F00] bg-orange-50/50 text-[#FF6F00] dark:border-orange-400 dark:bg-orange-900/20 dark:text-orange-100"
                                : "border-gray-200 bg-white hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700/50"
                            }`}
                          >
                            <span className="block text-sm font-bold">{item.label}</span>
                            <span className="mt-1 block text-[10px] text-gray-500 dark:text-gray-400 font-semibold">{item.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Timeline */}
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Required Delivery Window
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { id: "fast", label: "Express Delivery", desc: "Tight deadlines" },
                          { id: "standard", label: "Standard Pipeline", desc: "Normal balanced pace" },
                          { id: "no-rush", label: "Flexible/Ongoing", desc: "No immediate rush" }
                        ].map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, timeline: item.id }))}
                            className={`rounded-xl border p-3 text-center transition-all ${
                              formData.timeline === item.id
                                ? "border-emerald-600 bg-emerald-50/50 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-900/20 dark:text-emerald-100"
                                : "border-gray-200 bg-white hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700/50"
                            }`}
                          >
                            <span className="block text-sm font-bold">{item.label}</span>
                            <span className="mt-1 block text-[10px] text-gray-500 dark:text-gray-400 font-semibold">{item.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Real-time pricing indicator */}
                    <div className="rounded-xl bg-blue-50 p-4 dark:bg-gray-700/40 border border-blue-100 dark:border-gray-700/60 flex flex-col sm:flex-row justify-between items-center gap-4">
                      <div>
                        <span className="text-xs font-bold text-[#1565C0] uppercase tracking-wider dark:text-blue-400">
                          Instant Estimate Projection
                        </span>
                        <div className="text-2xl font-bold font-sans text-blue-900 dark:text-blue-200 mt-1">
                          ₹{estimate.min.toLocaleString("en-IN")} - ₹{estimate.max.toLocaleString("en-IN")}
                          <span className="text-xs font-normal text-gray-500 dark:text-gray-400 block sm:inline sm:ml-2">
                            (Estimated cost range)
                          </span>
                        </div>
                      </div>
                      <div className="text-center sm:text-right">
                        <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider block font-bold">
                          Delivery Timeline
                        </span>
                        <span className="font-bold text-gray-700 dark:text-gray-300 block mt-1">
                          {estimate.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Your Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                          placeholder="Karthik Kollas"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Your Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                          placeholder="karthik@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Mobile Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Company / Institution Name
                        </label>
                        <input
                          type="text"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleInputChange}
                          className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                          placeholder="Kollas Enterprise"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Any specific features or custom integrations?
                      </label>
                      <textarea
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                        placeholder="Need WhatsApp integration and a custom billing reports panel..."
                      />
                    </div>

                    {/* Summary card */}
                    <div className="rounded-xl border border-gray-200 bg-gray-50/50 p-3 text-xs dark:border-gray-700 dark:bg-gray-800">
                      <span className="font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider block mb-1">
                        Selected Projection Summary
                      </span>
                      <div className="flex justify-between items-center text-gray-600 dark:text-gray-400 font-semibold">
                        <span>Project Estimate: <strong className="text-gray-800 dark:text-gray-200">₹{estimate.min.toLocaleString("en-IN")} - ₹{estimate.max.toLocaleString("en-IN")}</strong></span>
                        <span>Timeline: <strong className="text-gray-800 dark:text-gray-200">{estimate.duration}</strong></span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Footer Controls */}
                <div className="mt-8 flex justify-between border-t border-gray-100 pt-4 dark:border-gray-700">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => s - 1)}
                      className="flex items-center gap-2 rounded-md border border-gray-300 px-4 py-2 text-sm font-semibold hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
                    >
                      <LucideIcon name="ArrowLeft" size={16} />
                      Back
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => s + 1)}
                      className="flex items-center gap-2 rounded-md bg-[#1565C0] px-6 py-2 text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
                    >
                      Continue
                      <LucideIcon name="ArrowRight" size={16} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="flex items-center gap-2 rounded-md bg-[#1565C0] px-6 py-2 text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-lg hover:scale-[1.01]"
                    >
                      Submit & Get Consultation
                      <LucideIcon name="Check" size={16} />
                    </button>
                  )}
                </div>
              </form>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
                <LucideIcon name="CheckCircle" size={40} />
              </div>
              <h3 className="mt-4 text-2xl font-bold font-sans">Quotation Request Received!</h3>
              <p className="mt-2 max-w-md text-sm text-gray-500 dark:text-gray-400 font-semibold">
                Thank you, <strong className="text-gray-900 dark:text-gray-100">{formData.name}</strong>. We have projected your cost at <strong className="text-blue-600 dark:text-blue-400">₹{estimate.min.toLocaleString("en-IN")} - ₹{estimate.max.toLocaleString("en-IN")}</strong> with a delivery time of <strong>{estimate.duration}</strong>.
              </p>
              <p className="mt-4 text-xs text-gray-400 dark:text-gray-500 max-w-sm font-semibold">
                A technical consultant from our Hyderabad team will review your requirements and reach out to you at <strong className="text-gray-700 dark:text-gray-300">{formData.phone}</strong> or <strong className="text-gray-700 dark:text-gray-300">{formData.email}</strong> within the next 2-4 business hours.
              </p>

              <button
                onClick={handleReset}
                className="mt-8 rounded-md border border-blue-600 px-5 py-2 text-sm font-bold text-blue-600 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-900/20"
              >
                Estimate Another Project
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
