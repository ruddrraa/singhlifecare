"use client";

import React from "react";
import Image from "next/image";
import {
  Activity,
  ArrowRight,
  PhoneCall,
  ShieldCheck,
  Scan,
  Accessibility,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { HOSPITAL_INFO, TRUST_STRIP_ITEMS } from "@/data/hospitalData";
import { ScrollReveal } from "./ScrollReveal";

interface HeroSectionProps {
  onOpenBooking: (defaultDept?: string) => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5F7F4] via-[#F9FBF9] to-white pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column: Editorial Headline & CTAs matching designreference.png */}
          <div className="lg:col-span-6 space-y-6">
            <ScrollReveal variant="up" delayMs={0}>
              <div className="inline-flex items-center gap-2 bg-white border border-[#DCE6DF] shadow-sm px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-[#0D4A3A]">
                <Activity className="w-4 h-4 text-[#126E55]" />
                <span>{HOSPITAL_INFO.tagline}</span>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="up" delayMs={80}>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] leading-[1.05] tracking-tight text-[#111C18]">
                Trusted, Affordable &amp; 24x7{" "}
                <span className="italic text-[#126E55]">Multispecialty</span>{" "}
                Healthcare in Ghazipur
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="up" delayMs={140}>
              <p className="text-base sm:text-lg text-[#4F5D57] leading-relaxed max-w-xl">
                From emergency trauma care and advanced diagnostics (CT Scan,
                Dialysis, Blood Bank) to expert OPD consultations—serving
                Ghazipur with compassion.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="up" delayMs={200}>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex items-center gap-2.5 bg-[#0D4A3A] hover:bg-[#09382B] text-white font-medium text-sm sm:text-base px-6 py-3.5 rounded-full shadow-[0_10px_25px_rgba(13,74,58,0.18)] transition-all duration-200 active:scale-[0.98]"
                >
                  <span>Book OPD Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={HOSPITAL_INFO.emergencyPhones[0].href}
                  className="inline-flex items-center gap-2.5 bg-white hover:bg-[#EAF3EE] text-[#0D4A3A] border border-[#CFE0D6] font-medium text-sm sm:text-base px-5 py-3.5 rounded-full shadow-sm transition-all duration-200"
                >
                  <PhoneCall className="w-4 h-4 text-[#126E55]" />
                  <span>
                    Call Emergency: {HOSPITAL_INFO.emergencyPhones[0].display}
                  </span>
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="up" delayMs={250}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-[#4F5D57]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#126E55]" />
                  OPD: {HOSPITAL_INFO.operatingHours.opd}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#126E55]" />
                  Open 24 Hours, 7 Days a Week
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Accessibility className="w-4 h-4 text-[#126E55]" />
                  Wheelchair Accessible
                </span>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Real Hospital Photos Composition inspired by designreference.png */}
          <div className="lg:col-span-6">
            <ScrollReveal variant="scale" delayMs={100}>
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div className="relative rounded-[32px] bg-[#EAF3EE] p-4 sm:p-5 border border-[#DCE8E0] shadow-[0_22px_54px_rgba(13,74,58,0.08)]">
                  <div className="grid grid-cols-12 gap-3.5 items-stretch">
                    {/* Primary Doctor Consultation Photo */}
                    <div className="col-span-12 sm:col-span-7 relative rounded-[22px] overflow-hidden bg-white min-h-[280px] sm:min-h-[340px]">
                      <Image
                        src="/images/hospital/doctor-consultation.jpg"
                        alt="Senior Consultant in OPD Chamber at Singh Life Care Hospital"
                        fill
                        priority
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 58vw, 330px"
                        className="object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D2820]/70 to-transparent" />
                      <div className="absolute bottom-3.5 left-3.5 right-3.5 bg-white/95 backdrop-blur-sm rounded-2xl px-3.5 py-2.5 shadow-sm border border-[#E2EAE4] flex items-center gap-2.5">
                        <ShieldCheck className="w-5 h-5 text-[#0D4A3A] shrink-0" />
                        <div className="leading-tight">
                          <p className="text-xs font-medium text-[#111C18]">
                            PM-JAY / Ayushman Bharat
                          </p>
                          <p className="text-[11px] text-[#4F5D57]">
                            Cashless Treatment Empanelled
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right Stack: Two Real Campus Photos */}
                    <div className="col-span-12 sm:col-span-5 flex flex-col gap-3.5">
                      <div className="relative rounded-[22px] overflow-hidden bg-white h-40 sm:h-1/2 border border-white">
                        <Image
                          src="/images/hospital/campus-nursing.jpg"
                          alt="Singh Life Care Hospital & Nursing College Campus NH-97"
                          fill
                          priority
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 240px"
                          className="object-cover"
                        />
                        <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-[11px] font-medium text-[#0D4A3A] shadow-sm">
                          NH-97 Campus
                        </div>
                      </div>

                      <div className="relative rounded-[22px] overflow-hidden bg-white h-40 sm:h-1/2 border border-white">
                        <Image
                          src="/images/hospital/medical-team.jpg"
                          alt="Medical Team at Singh Life Care Hospital Ghazipur"
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 240px"
                          className="object-cover"
                        />
                        <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl text-[11px] font-medium text-[#111C18] shadow-sm">
                          24x7 Care &amp; Diagnostics Team
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Trust Strip below Hero: 4 Clean Sage/White Cards */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST_STRIP_ITEMS.map((item, idx) => {
            const Icon =
              idx === 0
                ? Clock
                : idx === 1
                  ? ShieldCheck
                  : idx === 2
                    ? Scan
                    : Accessibility;
            const cardBg =
              idx === 0
                ? "bg-[#EFF6F1]"
                : idx === 1
                  ? "bg-[#EFF4F7]"
                  : idx === 2
                    ? "bg-[#F2F7F4]"
                    : "bg-[#FAF6EC]";

            return (
              <ScrollReveal key={item.title} variant="up" delayMs={idx * 65}>
                <div
                  className={`h-full rounded-[22px] p-5 border border-[#E4ECE6] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex items-start gap-3.5 ${cardBg}`}
                >
                  <div className="w-11 h-11 rounded-2xl bg-white text-[#0D4A3A] flex items-center justify-center shadow-sm shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm sm:text-[15px] font-medium text-[#111C18] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#4F5D57] mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
