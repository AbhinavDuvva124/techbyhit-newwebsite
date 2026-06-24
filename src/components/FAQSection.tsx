"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { faqData } from "@/data/constants";

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-24 bg-[#101726] relative overflow-hidden">
      {/* Lime glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#C7F64F]/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/20 text-[#C7F64F] text-xs font-semibold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Common Queries</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-brand-muted-gray text-xs md:text-sm max-w-xl mx-auto">
            Got questions about processes, timelines, or performance tracking? Find key answers here or drop us a message.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="flex flex-col gap-4">
          {faqData.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`glass-panel rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? "border-[#C7F64F]/25 bg-[#121A2C]/85" : "border-white/5"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 hover:bg-white/2 transition-all"
                >
                  <span className="font-bold text-white text-sm md:text-base tracking-wide">
                    {faq.question}
                  </span>
                  <span
                    className={`w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-brand-muted-gray transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-[#C7F64F]/15 text-[#C7F64F]" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                <div
                  className={`transition-all duration-350 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-[300px] border-t border-white/5 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-6 py-5 text-xs md:text-sm text-brand-muted-gray leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
