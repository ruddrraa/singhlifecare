"use client";

import React, { useState, useCallback } from "react";
import { CheckCircle2, X } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SpecialitiesSection } from "@/components/SpecialitiesSection";
import { FacilitiesSection } from "@/components/FacilitiesSection";
import { GallerySection } from "@/components/GallerySection";
import { DoctorsSection } from "@/components/DoctorsSection";
import { AyushmanBanner } from "@/components/AyushmanBanner";
import { AppointmentSection } from "@/components/AppointmentSection";
import { FaqSection } from "@/components/FaqSection";
import { AppointmentModal } from "@/components/AppointmentModal";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDept, setSelectedDept] = useState<string | undefined>(
    undefined
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleOpenBooking = useCallback((dept?: string) => {
    setSelectedDept(dept);
    setModalOpen(true);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((curr) => (curr === message ? null : curr));
    }, 6000);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111C18]">
      <Navbar onOpenBooking={handleOpenBooking} />

      <main className="flex-1">
        <HeroSection onOpenBooking={handleOpenBooking} />
        <AboutSection onOpenBooking={handleOpenBooking} />
        <SpecialitiesSection onSelectSpeciality={handleOpenBooking} />
        <FacilitiesSection />
        <GallerySection />
        <DoctorsSection onBookDoctor={handleOpenBooking} />
        <AyushmanBanner onOpenBooking={handleOpenBooking} />
        <AppointmentSection onSuccessToast={showToast} />
        <FaqSection />
      </main>

      <ContactFooter onOpenBooking={handleOpenBooking} />

      <AppointmentModal
        isOpen={modalOpen}
        defaultDepartment={selectedDept}
        onClose={() => setModalOpen(false)}
        onSuccessToast={showToast}
      />

      {/* Instant Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 sm:bottom-6 right-4 sm:right-6 z-50 max-w-md bg-[#0D4A3A] text-white rounded-2xl p-4 shadow-2xl border border-white/15 flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-[#EAF3EE] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm leading-relaxed flex-1">
            {toastMessage}
          </p>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="text-white/70 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
