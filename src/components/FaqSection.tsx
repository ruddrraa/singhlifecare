"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQS } from "@/data/hospitalData";
import { ScrollReveal } from "./ScrollReveal";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <div className="text-center mb-10 sm:mb-12">
            <span className="inline-flex items-center gap-2 bg-[#EAF3EE] text-[#0D4A3A] text-xs font-medium px-3.5 py-1.5 rounded-full mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              Patient Guide &amp; FAQs
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.08] text-[#111C18]">
              Frequently Asked{" "}
              <span className="italic text-[#126E55]">Questions</span>
            </h2>
            <p className="text-sm sm:text-base text-[#4F5D57] mt-2.5">
              Quick answers about 24x7 emergency care, OPD appointments,
              Ayushman Bharat (PM-JAY), and campus facilities in Ghazipur.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <ScrollReveal key={item.question} variant="up" delayMs={idx * 45}>
                <div
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "bg-[#F5F7F4] border-[#CFE0D6]"
                      : "bg-white border-[#E6ECE8] hover:border-[#CFE0D6]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-sans text-sm sm:text-base font-medium text-[#111C18]">
                      {item.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "bg-[#0D4A3A] text-white rotate-180"
                          : "bg-[#EAF3EE] text-[#0D4A3A]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-sm text-[#4F5D57] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
