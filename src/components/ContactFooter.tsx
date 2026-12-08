"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  Accessibility,
  ShieldCheck,
  PhoneCall,
} from "lucide-react";
import { HOSPITAL_INFO } from "@/data/hospitalData";
import { ScrollReveal } from "./ScrollReveal";

interface ContactFooterProps {
  onOpenBooking: (defaultDept?: string) => void;
}

export function ContactFooter({ onOpenBooking }: ContactFooterProps) {
  const [activeBranchIdx, setActiveBranchIdx] = useState(0);
  const currentBranch = HOSPITAL_INFO.branches[activeBranchIdx];

  return (
    <footer id="contact" className="bg-[#F5F7F4] border-t border-[#E2EAE4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <ScrollReveal variant="up">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 bg-white border border-[#DCE6DF] text-[#0D4A3A] text-xs font-medium px-3.5 py-1.5 rounded-full mb-3">
              Two Campuses in Ghazipur
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] text-[#111C18]">
              Visit{" "}
              <span className="italic text-[#126E55]">Singh Life Care</span>{" "}
              Hospital
            </h2>
            <p className="text-sm sm:text-base text-[#4F5D57] mt-3">
              Conveniently accessible at both Ghazipur City Center (Rajdepur
              Tiraha) and National Highway 97 (Rauza).
            </p>
          </div>
        </ScrollReveal>

        {/* Two Location Cards Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {HOSPITAL_INFO.branches.map((branch, idx) => (
            <ScrollReveal key={branch.id} variant="up" delayMs={idx * 80}>
              <div className="h-full rounded-[26px] bg-white border border-[#DCE6DF] p-6 sm:p-7 shadow-[0_10px_30px_rgba(13,74,58,0.05)] flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 bg-[#EAF3EE] text-[#0D4A3A] text-xs font-medium px-3 py-1 rounded-full">
                      <MapPin className="w-3.5 h-3.5" />
                      {branch.title}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#4F5D57]">
                      <Accessibility className="w-3.5 h-3.5 text-[#126E55]" />
                      Wheelchair Accessible
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[26px] text-[#111C18] mb-2">
                    {branch.name}
                  </h3>
                  <p className="text-sm text-[#4F5D57] leading-relaxed mb-4">
                    {branch.address}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {branch.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[11px] font-medium bg-[#F5F7F4] text-[#0D4A3A] px-2.5 py-1 rounded-full border border-[#E2EAE4]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E7ECE8]">
                  <button
                    type="button"
                    onClick={() => setActiveBranchIdx(idx)}
                    className={`text-xs sm:text-sm font-medium px-4 py-2 rounded-full transition-colors ${
                      activeBranchIdx === idx
                        ? "bg-[#0D4A3A] text-white"
                        : "bg-[#EAF3EE] text-[#0D4A3A] hover:bg-[#DCECE3]"
                    }`}
                  >
                    {activeBranchIdx === idx
                      ? "Showing on Map Below"
                      : "View on Map"}
                  </button>

                  <a
                    href={branch.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#0D4A3A] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Contact Info Strip + Embedded Ghazipur Map */}
        <ScrollReveal variant="up" delayMs={100}>
          <div className="rounded-[28px] bg-white border border-[#DCE6DF] overflow-hidden shadow-[0_14px_40px_rgba(13,74,58,0.06)] grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-white">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#126E55] mb-1">
                    24x7 Helplines &amp; Landlines
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#111C18]">
                    Reach Us Anytime
                  </h3>
                </div>

                <div className="rounded-2xl bg-[#FAF6EC] border border-[#EAE2CC] p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0D4A3A] flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5" />
                    24x7 Emergency &amp; Ambulance Helpline
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {HOSPITAL_INFO.emergencyPhones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        className="text-sm sm:text-base font-medium text-[#0D4A3A] hover:underline"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#126E55] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs text-[#4F5D57]">
                        Hospital Landline Numbers
                      </p>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 font-medium text-[#111C18]">
                        {HOSPITAL_INFO.landlines.map((line) => (
                          <a
                            key={line.href}
                            href={line.href}
                            className="hover:text-[#0D4A3A] transition-colors"
                          >
                            {line.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#126E55] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs text-[#4F5D57]">Official Email</p>
                      <a
                        href={`mailto:${HOSPITAL_INFO.email}`}
                        className="font-medium text-[#111C18] hover:text-[#0D4A3A] transition-colors break-all"
                      >
                        {HOSPITAL_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#126E55] mt-1 shrink-0" />
                    <div>
                      <p className="text-xs text-[#4F5D57]">Operating Hours</p>
                      <p className="font-medium text-[#111C18]">
                        {HOSPITAL_INFO.operatingHours.overall}
                      </p>
                      <p className="text-xs text-[#4F5D57]">
                        OPD Standard Hours: {HOSPITAL_INFO.operatingHours.opd}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="w-full bg-[#0D4A3A] hover:bg-[#09382B] text-white text-sm font-medium py-3 px-5 rounded-full transition-colors"
              >
                Book OPD Appointment
              </button>
            </div>

            <div className="lg:col-span-7 flex flex-col bg-[#EFF5F0]">
              <div className="bg-[#F5F7F4] px-4 py-2.5 border-b border-[#E2EAE4] flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#0D4A3A]">
                  Map View: {currentBranch.label}
                </span>
                <div className="flex items-center gap-1.5">
                  {HOSPITAL_INFO.branches.map((b, idx) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setActiveBranchIdx(idx)}
                      className={`text-xs px-3 py-1 rounded-full transition-colors ${
                        activeBranchIdx === idx
                          ? "bg-[#0D4A3A] text-white"
                          : "bg-white text-[#4F5D57] hover:bg-[#EAF3EE]"
                      }`}
                    >
                      {b.shortLabel}
                    </button>
                  ))}
                </div>
              </div>

              <iframe
                title={`Google Map - ${currentBranch.label}`}
                src={currentBranch.mapEmbedUrl}
                className="w-full h-72 sm:h-80 lg:h-full min-h-[320px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Main Footer matching designreference.png deep forest emerald */}
      <div className="bg-[#0B4133] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white p-0.5 shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="Singh Life Care Hospital Logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <h3 className="font-serif text-2xl text-white leading-none">
                  Singh Life Care Hospital Pvt. Ltd.
                </h3>
                <p className="text-xs text-[#EAF3EE]/85 mt-1">
                  Ghazipur, Uttar Pradesh
                </p>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed max-w-md">
              {HOSPITAL_INFO.tagline}. Committed to accessible, ethical, and
              cashless PM-JAY healthcare for Ghazipur and neighbouring regions.
            </p>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3 py-1.5 rounded-full text-xs text-[#EAF3EE]">
              <ShieldCheck className="w-4 h-4" />
              <span>PM-JAY / Ayushman Bharat Empanelled</span>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-sans text-sm font-semibold uppercase tracking-wider text-[#EAF3EE]">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#specialities"
                  className="hover:text-white transition-colors"
                >
                  Clinical Specialities
                </a>
              </li>
              <li>
                <a
                  href="#facilities"
                  className="hover:text-white transition-colors"
                >
                  Diagnostics &amp; Facilities
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="hover:text-white transition-colors"
                >
                  Campus Gallery
                </a>
              </li>
              <li>
                <a
                  href="#doctors"
                  className="hover:text-white transition-colors"
                >
                  Our Doctors
                </a>
              </li>
              <li>
                <a
                  href="#ayushman"
                  className="hover:text-white transition-colors"
                >
                  Ayushman Bharat (PM-JAY)
                </a>
              </li>
              <li>
                <a
                  href="#book-appointment"
                  className="hover:text-white transition-colors"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3 text-sm text-white/80">
            <h4 className="font-sans text-sm font-semibold uppercase tracking-wider text-[#EAF3EE]">
              Campuses &amp; Direct Contact
            </h4>
            <p className="text-xs leading-relaxed">
              <strong className="text-white">City Center:</strong>{" "}
              {HOSPITAL_INFO.branches[0].address}
            </p>
            <p className="text-xs leading-relaxed">
              <strong className="text-white">NH-97 Campus:</strong>{" "}
              {HOSPITAL_INFO.branches[1].address}
            </p>
            <div className="pt-1 space-y-1 text-xs">
              <p>
                <strong className="text-white">24x7 Emergency:</strong>{" "}
                <a
                  href={HOSPITAL_INFO.emergencyPhones[0].href}
                  className="hover:underline text-white"
                >
                  {HOSPITAL_INFO.emergencyPhones[0].display}
                </a>
                ,{" "}
                <a
                  href={HOSPITAL_INFO.emergencyPhones[1].href}
                  className="hover:underline text-white"
                >
                  {HOSPITAL_INFO.emergencyPhones[1].display}
                </a>
              </p>
              <p>
                <strong className="text-white">Landlines:</strong>{" "}
                <a
                  href={HOSPITAL_INFO.landlines[0].href}
                  className="hover:underline"
                >
                  {HOSPITAL_INFO.landlines[0].display}
                </a>
                ,{" "}
                <a
                  href={HOSPITAL_INFO.landlines[1].href}
                  className="hover:underline"
                >
                  {HOSPITAL_INFO.landlines[1].display}
                </a>
              </p>
              <p>
                <strong className="text-white">Email:</strong>{" "}
                <a
                  href={`mailto:${HOSPITAL_INFO.email}`}
                  className="hover:underline"
                >
                  {HOSPITAL_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/70">
            <p>
              © {new Date().getFullYear()} Singh Life Care Hospital Pvt. Ltd.,
              Ghazipur. All rights reserved.
            </p>
            <p>Open 24 Hours • Wheelchair Accessible • PM-JAY Empanelled</p>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Quick-Action Bar */}
      <div className="sm:hidden sticky bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#DCE6DF] px-3 py-2 grid grid-cols-2 gap-2 shadow-[0_-4px_20px_rgba(13,74,58,0.08)]">
        <a
          href={HOSPITAL_INFO.emergencyPhones[0].href}
          className="inline-flex items-center justify-center gap-1.5 bg-[#EAF3EE] text-[#0D4A3A] text-xs font-medium py-2.5 rounded-full"
        >
          <PhoneCall className="w-3.5 h-3.5" />
          <span>24/7 Emergency</span>
        </a>
        <button
          type="button"
          onClick={() => onOpenBooking()}
          className="inline-flex items-center justify-center gap-1.5 bg-[#0D4A3A] text-white text-xs font-medium py-2.5 rounded-full"
        >
          <span>Book OPD</span>
        </button>
      </div>
    </footer>
  );
}
