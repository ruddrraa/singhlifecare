"use client";

import React from "react";
import {
  Stethoscope,
  Bone,
  Baby,
  Activity,
  Flame,
  Scissors,
  ArrowUpRight,
} from "lucide-react";
import { SPECIALITIES, Speciality } from "@/data/hospitalData";
import { ScrollReveal } from "./ScrollReveal";

interface SpecialitiesSectionProps {
  onSelectSpeciality: (department: string) => void;
}

function getSpecialityIcon(name: Speciality["iconName"]) {
  switch (name) {
    case "stethoscope":
      return Stethoscope;
    case "bone":
      return Bone;
    case "baby":
      return Baby;
    case "activity":
      return Activity;
    case "flame":
      return Flame;
    case "scissors":
      return Scissors;
  }
}

export function SpecialitiesSection({
  onSelectSpeciality,
}: SpecialitiesSectionProps) {
  return (
    <section
      id="specialities"
      className="py-16 sm:py-20 bg-gradient-to-b from-white to-[#F5F7F4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 bg-[#EAF3EE] text-[#0D4A3A] text-xs font-medium px-3.5 py-1.5 rounded-full mb-3">
                Clinical Specialities
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#111C18]">
                Specialized Care Across{" "}
                <span className="italic text-[#126E55]">Every Stage</span> of
                Health
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4F5D57] max-w-md">
              Experienced consultants, 24x7 emergency readiness, and seamless
              coordination with our in-house diagnostics.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SPECIALITIES.map((spec, idx) => {
            const Icon = getSpecialityIcon(spec.iconName);

            return (
              <ScrollReveal key={spec.id} variant="up" delayMs={idx * 65}>
                <div
                  className={`group h-full rounded-[24px] p-6 sm:p-7 border border-[#E2EAE4] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(13,74,58,0.08)] flex flex-col justify-between ${spec.accentBg}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="w-14 h-14 rounded-2xl bg-white text-[#0D4A3A] flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105">
                        <Icon className="w-7 h-7" />
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onSelectSpeciality(
                            spec.id === "general-medicine"
                              ? "General Medicine (Dr. Rajesh Rai)"
                              : spec.name
                          )
                        }
                        aria-label={`Book consultation for ${spec.name}`}
                        className="w-10 h-10 rounded-full bg-white hover:bg-[#0D4A3A] text-[#0D4A3A] hover:text-white border border-[#DCE6DF] flex items-center justify-center transition-colors shadow-sm"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-[26px] text-[#111C18] mb-2">
                      {spec.name}
                    </h3>
                    <p className="text-sm text-[#4F5D57] leading-relaxed mb-5">
                      {spec.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-[#111C18]/5">
                    {spec.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white text-[#0D4A3A] border border-[#E2EAE4]"
                      >
                        {tag}
                      </span>
                    ))}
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
