"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Clock,
  ShieldCheck,
  Accessibility,
  CheckCircle2,
  Phone,
} from "lucide-react";
import { HOSPITAL_INFO } from "@/data/hospitalData";
import { ScrollReveal } from "./ScrollReveal";

interface AboutSectionProps {
  onOpenBooking: (defaultDept?: string) => void;
}

export function AboutSection({ onOpenBooking }: AboutSectionProps) {
  return (
    <section id="about" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Real Hospital Building Photo Card matching designreference.png */}
          <div className="lg:col-span-6">
            <ScrollReveal variant="left">
              <div className="relative">
                <div className="relative h-[300px] sm:h-[370px] rounded-[26px] overflow-hidden border border-[#E2EAE4] shadow-[0_18px_45px_rgba(13,74,58,0.08)] bg-[#EFF5F0]">
                  <Image
                    src="/images/hospital/campus-main.jpg"
                    alt="Singh Life Care Hospital Pvt. Ltd. Building in Ghazipur"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                {/* Floating white pill badge inspired by designreference.png */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-6 sm:-left-5 bg-white rounded-2xl px-4 py-3 shadow-[0_12px_30px_rgba(13,74,58,0.12)] border border-[#E2EAE4] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#EAF3EE] text-[#0D4A3A] flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-xs font-medium text-[#111C18]">
                      Modern Facilities &amp;
                    </p>
                    <p className="text-xs font-medium text-[#126E55]">
                      24x7 Emergency Technology
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Copy Block */}
          <div className="lg:col-span-6 space-y-5">
            <ScrollReveal variant="up">
              <span className="inline-flex items-center gap-2 bg-[#EAF3EE] text-[#0D4A3A] text-xs font-medium px-3.5 py-1.5 rounded-full">
                About Singh Life Care
              </span>
            </ScrollReveal>

            <ScrollReveal variant="up" delayMs={70}>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#111C18]">
                Modern Hospital for a{" "}
                <span className="italic text-[#126E55]">Healthier</span>{" "}
                Ghazipur
              </h2>
            </ScrollReveal>

            <ScrollReveal variant="up" delayMs={130}>
              <p className="text-base text-[#4F5D57] leading-relaxed">
                <strong className="text-[#111C18]">
                  Singh Life Care Hospital Pvt. Ltd.
                </strong>{" "}
                is a leading multispecialty healthcare center serving Ghazipur
                from our centrally located{" "}
                <strong className="text-[#111C18]">Rajdepur Tiraha</strong>{" "}
                branch and our{" "}
                <strong className="text-[#111C18]">
                  NH-97 Rauza Hospital &amp; Nursing College Campus
                </strong>
                .
              </p>
              <p className="text-base text-[#4F5D57] leading-relaxed mt-3">
                By uniting experienced physicians, 24x7 emergency &amp; trauma
                care, in-house CT Scan, digital ultrasound, pathology, dialysis,
                and an on-site blood bank, we ensure timely, dignified, and
                affordable treatment—including cashless care under{" "}
                <strong className="text-[#111C18]">
                  PM-JAY / Ayushman Bharat
                </strong>
                .
              </p>
            </ScrollReveal>

            <ScrollReveal variant="up" delayMs={180}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="flex items-start gap-2.5 text-sm text-[#111C18]">
                  <CheckCircle2 className="w-4 h-4 text-[#126E55] mt-0.5 shrink-0" />
                  <span>Open 24 Hours, 7 Days a Week</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-[#111C18]">
                  <CheckCircle2 className="w-4 h-4 text-[#126E55] mt-0.5 shrink-0" />
                  <span>OPD Hours: 8:30 AM – 6:30 PM</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-[#111C18]">
                  <CheckCircle2 className="w-4 h-4 text-[#126E55] mt-0.5 shrink-0" />
                  <span>AC &amp; Non-AC Wards &amp; Day Care</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-[#111C18]">
                  <CheckCircle2 className="w-4 h-4 text-[#126E55] mt-0.5 shrink-0" />
                  <span>PM-JAY Cashless Empanelment</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="up" delayMs={230}>
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex items-center gap-2.5 bg-[#0D4A3A] hover:bg-[#09382B] text-white text-sm font-medium px-6 py-3 rounded-full shadow-sm transition-all"
                >
                  <span>Book OPD Visit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={HOSPITAL_INFO.landlines[0].href}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#0D4A3A] hover:text-[#126E55] transition-colors"
                >
                  <span className="w-9 h-9 rounded-full bg-[#EAF3EE] flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </span>
                  <span>Helpdesk: {HOSPITAL_INFO.landlines[0].display}</span>
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* 4-Column Stat Bar matching designreference.png */}
        <ScrollReveal variant="up" delayMs={120}>
          <div className="mt-14 rounded-[24px] bg-[#EFF5F0] border border-[#E2EAE4] px-6 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-white text-[#0D4A3A] flex items-center justify-center shadow-sm shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-[#111C18] leading-none">
                  24x7
                </p>
                <p className="text-xs text-[#4F5D57] mt-1">
                  Emergency &amp; Trauma Care
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-white text-[#0D4A3A] flex items-center justify-center shadow-sm shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-[#111C18] leading-none">
                  2 Campuses
                </p>
                <p className="text-xs text-[#4F5D57] mt-1">
                  Rajdepur Tiraha &amp; NH-97 Rauza
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-white text-[#0D4A3A] flex items-center justify-center shadow-sm shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-[#111C18] leading-none">
                  PM-JAY
                </p>
                <p className="text-xs text-[#4F5D57] mt-1">
                  Ayushman Bharat Cashless
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-white text-[#0D4A3A] flex items-center justify-center shadow-sm shrink-0">
                <Accessibility className="w-5 h-5" />
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-[#111C18] leading-none">
                  100%
                </p>
                <p className="text-xs text-[#4F5D57] mt-1">
                  Wheelchair Accessible
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
