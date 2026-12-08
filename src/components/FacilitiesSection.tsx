"use client";

import React from "react";
import {
  Droplets,
  HeartPulse,
  Scan,
  Microscope,
  Bed,
  Accessibility,
  ShieldCheck,
  Clock,
  Cpu,
  HeartHandshake,
} from "lucide-react";
import { FACILITIES, Facility } from "@/data/hospitalData";
import { ScrollReveal } from "./ScrollReveal";

function getFacilityIcon(name: Facility["iconName"]) {
  switch (name) {
    case "droplets":
      return Droplets;
    case "heartPulse":
      return HeartPulse;
    case "scan":
      return Scan;
    case "microscope":
      return Microscope;
    case "bed":
      return Bed;
    case "accessibility":
      return Accessibility;
  }
}

const WHY_CHOOSE = [
  {
    icon: Clock,
    title: "24x7 Care & Dialysis",
    desc: "Round-the-clock emergency response, trauma stabilization, and continuous dialysis support.",
    bg: "bg-[#FBF4E9]",
  },
  {
    icon: Cpu,
    title: "In-House Diagnostics",
    desc: "CT / CAT Scan, Digital Ultrasound, Pathology Lab & Blood Bank under one roof.",
    bg: "bg-[#EFF6F1]",
  },
  {
    icon: ShieldCheck,
    title: "PM-JAY Cashless",
    desc: "Official Ayushman Bharat empanelment for transparent, affordable treatment.",
    bg: "bg-[#FBF4E9]",
  },
  {
    icon: HeartHandshake,
    title: "Accessible & Caring",
    desc: "Wheelchair-friendly campus, AC & Non-AC wards, and dedicated nursing care.",
    bg: "bg-[#EFF6F1]",
  },
];

export function FacilitiesSection() {
  return (
    <section id="facilities" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 bg-[#EAF3EE] text-[#0D4A3A] text-xs font-medium px-3.5 py-1.5 rounded-full mb-3">
              Diagnostics &amp; Infrastructure
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#111C18]">
              Advanced Diagnostics &amp;{" "}
              <span className="italic text-[#126E55]">Hospital</span>{" "}
              Facilities
            </h2>
            <p className="text-sm sm:text-base text-[#4F5D57] mt-3">
              Accurate reporting and essential inpatient infrastructure—designed
              for rapid diagnosis, patient comfort, and complete wheelchair
              accessibility.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {FACILITIES.map((fac, idx) => {
            const Icon = getFacilityIcon(fac.iconName);
            return (
              <ScrollReveal key={fac.id} variant="up" delayMs={idx * 65}>
                <div className="h-full rounded-[24px] bg-white border border-[#E6ECE8] hover:border-[#BDD4C7] p-6 shadow-[0_6px_24px_rgba(13,74,58,0.04)] hover:shadow-[0_14px_34px_rgba(13,74,58,0.08)] transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-[#EAF3EE] text-[#0D4A3A] flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-[#F5F7F4] text-[#0D4A3A] border border-[#DCE6DF]">
                        {fac.badge}
                      </span>
                    </div>

                    <p className="text-xs font-medium uppercase tracking-wider text-[#126E55] mb-1">
                      {fac.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl text-[#111C18] mb-2">
                      {fac.title}
                    </h3>
                    <p className="text-sm text-[#4F5D57] leading-relaxed">
                      {fac.details}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Why Choose Singh Life Care Row matching designreference.png */}
        <ScrollReveal variant="up" delayMs={120}>
          <div className="mt-16 pt-12 border-t border-[#E6ECE8] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-3">
              <span className="inline-flex items-center bg-[#EAF3EE] text-[#0D4A3A] text-xs font-medium px-3 py-1 rounded-full">
                Why Choose Singh Life Care
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#111C18] leading-tight">
                Trusted Care,{" "}
                <span className="italic text-[#126E55]">Lasting</span> Wellness
              </h3>
              <p className="text-sm text-[#4F5D57] leading-relaxed">
                Serving Ghazipur with transparent care, accessible architecture,
                and immediate emergency readiness around the clock.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {WHY_CHOOSE.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl p-4 bg-white border border-[#E6ECE8] shadow-sm"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl ${item.bg} text-[#0D4A3A] flex items-center justify-center mb-3`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-sans text-sm font-medium text-[#111C18] mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#4F5D57] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
