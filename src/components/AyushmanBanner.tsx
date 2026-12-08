"use client";

import React from "react";
import {
  ShieldCheck,
  IdCard,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

interface AyushmanBannerProps {
  onOpenBooking: (defaultDept?: string) => void;
}

export function AyushmanBanner({ onOpenBooking }: AyushmanBannerProps) {
  const whatsappUrl =
    "https://wa.me/919415209537?text=" +
    encodeURIComponent(
      "Hello Singh Life Care Hospital, I would like to check PM-JAY (Ayushman Bharat) cashless treatment eligibility and required documents."
    );

  return (
    <section id="ayushman" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="scale">
          <div className="relative overflow-hidden rounded-[28px] bg-[#0B4133] text-white p-7 sm:p-10 lg:p-12 shadow-[0_24px_60px_rgba(11,65,51,0.18)]">
            {/* Subtle architectural arc inspired by designreference.png bottom banner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -bottom-24 w-72 h-72 rounded-full border border-white/10"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 bg-white text-[#0D4A3A] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-sm">
                    <ShieldCheck className="w-4 h-4 text-[#0D4A3A]" />
                    PM-JAY / Ayushman Bharat Empanelled
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-white/15 text-[#EAF3EE] text-xs font-medium px-3 py-1.5 rounded-full">
                    Cashless Treatment Available
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.08] text-white">
                  Cashless Treatment Under{" "}
                  <span className="italic text-[#CBE4D6]">
                    Pradhan Mantri Jan Arogya Yojana
                  </span>{" "}
                  (PM-JAY)
                </h2>

                <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
                  Singh Life Care Hospital Pvt. Ltd. is proudly empanelled under{" "}
                  <strong className="text-white">
                    Ayushman Bharat (PM-JAY)
                  </strong>
                  , enabling eligible families in Ghazipur to receive cashless
                  hospitalization and covered medical procedures.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="flex items-start gap-2.5 bg-white/10 rounded-2xl p-3.5 border border-white/10">
                    <IdCard className="w-5 h-5 text-[#EAF3EE] shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm">
                      <p className="font-medium text-white">
                        What to Bring at Admission
                      </p>
                      <p className="text-white/80 mt-0.5">
                        Valid PM-JAY / Ayushman Card &amp; Government Photo ID
                        (Aadhaar Card)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 bg-white/10 rounded-2xl p-3.5 border border-white/10">
                    <CheckCircle2 className="w-5 h-5 text-[#EAF3EE] shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm">
                      <p className="font-medium text-white">
                        Dedicated Ayushman Helpdesk
                      </p>
                      <p className="text-white/80 mt-0.5">
                        Fast card verification &amp; pre-authorization support
                        at the hospital desk
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#EAF3EE] text-[#0D4A3A] font-medium text-sm sm:text-base px-6 py-3.5 rounded-full shadow-md transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Check Eligibility / Enquire on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking("General Medicine (Dr. Rajesh Rai)")
                  }
                  className="w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-medium text-sm px-6 py-3 rounded-full transition-all"
                >
                  <span>Book Consultation Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
