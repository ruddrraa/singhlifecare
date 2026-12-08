"use client";

import React from "react";
import { Clock, PhoneCall, ShieldCheck, Accessibility } from "lucide-react";
import { HOSPITAL_INFO } from "@/data/hospitalData";
import { AppointmentForm } from "./AppointmentForm";
import { ScrollReveal } from "./ScrollReveal";

interface AppointmentSectionProps {
  onSuccessToast: (message: string) => void;
}

export function AppointmentSection({
  onSuccessToast,
}: AppointmentSectionProps) {
  return (
    <section
      id="book-appointment"
      className="py-16 sm:py-20 bg-gradient-to-b from-white via-[#F5F7F4] to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal variant="left">
              <span className="inline-flex items-center gap-2 bg-[#EAF3EE] text-[#0D4A3A] text-xs font-medium px-3.5 py-1.5 rounded-full mb-3">
                OPD &amp; Diagnostic Scheduling
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#111C18]">
                Book Your{" "}
                <span className="italic text-[#126E55]">Appointment</span> or
                WhatsApp Us
              </h2>
              <p className="text-sm sm:text-base text-[#4F5D57] leading-relaxed mt-3">
                Reserve your OPD slot at our Rajdepur Tiraha or NH-97 Rauza
                campus in seconds. Confirm online or send your details directly
                to our hospital desk via WhatsApp.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="left" delayMs={90}>
              <div className="space-y-3">
                <div className="rounded-2xl bg-white border border-[#E2EAE4] p-4 shadow-sm flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EAF3EE] text-[#0D4A3A] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#111C18]">
                      Operating &amp; OPD Hours
                    </p>
                    <p className="text-xs text-[#4F5D57] mt-0.5">
                      Hospital Open 24x7 • Standard OPD:{" "}
                      <strong>{HOSPITAL_INFO.operatingHours.opd}</strong>
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FAF6EC] border border-[#EAE2CC] p-4 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white text-[#0D4A3A] flex items-center justify-center shrink-0 shadow-sm">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#111C18]">
                      24x7 Emergency &amp; Helpline
                    </p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 mt-0.5 text-xs font-medium text-[#0D4A3A]">
                      {HOSPITAL_INFO.emergencyPhones.map((p) => (
                        <a
                          key={p.href}
                          href={p.href}
                          className="hover:underline"
                        >
                          {p.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-[#E2EAE4] p-4 shadow-sm flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EFF4F7] text-[#0D4A3A] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#111C18]">
                      PM-JAY / Ayushman Bharat &amp; Accessibility
                    </p>
                    <p className="text-xs text-[#4F5D57] mt-0.5 flex items-center gap-1.5">
                      <Accessibility className="w-3.5 h-3.5 text-[#126E55] shrink-0" />
                      Cashless PM-JAY helpdesk &amp; 100% wheelchair access at
                      entrance.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7">
            <ScrollReveal variant="right" delayMs={60}>
              <div className="rounded-[28px] bg-white border border-[#DCE6DF] p-6 sm:p-8 shadow-[0_20px_50px_rgba(13,74,58,0.06)]">
                <div className="mb-6 pb-4 border-b border-[#E7ECE8]">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#111C18]">
                    Patient Registration &amp; OPD Request
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4F5D57] mt-1">
                    Fill in your details below to confirm or book immediately on
                    WhatsApp (+91 94152 09537).
                  </p>
                </div>

                <AppointmentForm onSuccessToast={onSuccessToast} />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
