"use client";

import React from "react";
import { Clock, ArrowRight, Stethoscope, Award, UserRound } from "lucide-react";
import { DOCTORS } from "@/data/hospitalData";
import { ScrollReveal } from "./ScrollReveal";

interface DoctorsSectionProps {
  onBookDoctor: (department: string) => void;
}

export function DoctorsSection({ onBookDoctor }: DoctorsSectionProps) {
  return (
    <section id="doctors" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 bg-[#EAF3EE] text-[#0D4A3A] text-xs font-medium px-3.5 py-1.5 rounded-full mb-3">
                Medical Team
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#111C18]">
                Meet Our{" "}
                <span className="italic text-[#126E55]">Experienced</span>{" "}
                Doctors
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4F5D57] max-w-md">
              Standard OPD consultations run daily from{" "}
              <strong className="text-[#0D4A3A]">8:30 AM – 6:30 PM</strong>,
              supported by 24x7 emergency medical officers.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DOCTORS.map((doc, idx) => (
            <ScrollReveal key={doc.id} variant="up" delayMs={idx * 80}>
              <div
                className={`h-full rounded-[26px] p-6 sm:p-7 border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  doc.isFeatured
                    ? "bg-[#F7FAF8] border-[#C6DCD0] shadow-[0_18px_45px_rgba(13,74,58,0.08)]"
                    : "bg-white border-[#E6ECE8] shadow-[0_8px_28px_rgba(13,74,58,0.04)]"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center border ${
                        doc.isFeatured
                          ? "bg-[#0D4A3A] text-white border-[#0D4A3A]"
                          : "bg-[#EAF3EE] text-[#0D4A3A] border-[#DCE6DF]"
                      }`}
                    >
                      {doc.isFeatured ? (
                        <Stethoscope className="w-7 h-7" />
                      ) : (
                        <UserRound className="w-7 h-7" />
                      )}
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-[#EAF3EE] text-[#0D4A3A]">
                      <Clock className="w-3.5 h-3.5" />
                      OPD: {doc.opdTiming}
                    </span>
                  </div>

                  {doc.isFeatured && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0D4A3A] bg-[#FAF6EC] border border-[#EAE2CC] px-2.5 py-0.5 rounded-full mb-2">
                      <Award className="w-3 h-3" />
                      Senior Lead Consultant
                    </span>
                  )}

                  <h3 className="font-serif text-2xl sm:text-[27px] text-[#111C18] leading-snug">
                    {doc.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#126E55] mt-1">
                    {doc.qualification}
                  </p>
                  <p className="text-sm text-[#4F5D57] leading-relaxed mt-3 mb-6">
                    {doc.bio}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onBookDoctor(
                      doc.isFeatured
                        ? "General Medicine (Dr. Rajesh Rai)"
                        : doc.department
                    )
                  }
                  className={`w-full inline-flex items-center justify-center gap-2 text-sm font-medium px-5 py-3 rounded-full transition-all ${
                    doc.isFeatured
                      ? "bg-[#0D4A3A] hover:bg-[#09382B] text-white shadow-sm"
                      : "bg-[#EAF3EE] hover:bg-[#0D4A3A] text-[#0D4A3A] hover:text-white"
                  }`}
                >
                  <span>
                    {doc.isFeatured
                      ? "Book OPD with Dr. Rajesh Rai"
                      : `Book ${doc.department} OPD`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
