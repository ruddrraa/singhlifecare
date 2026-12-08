"use client";

import React, { useEffect } from "react";
import { X, CalendarCheck } from "lucide-react";
import { AppointmentForm } from "./AppointmentForm";

interface AppointmentModalProps {
  isOpen: boolean;
  defaultDepartment?: string;
  onClose: () => void;
  onSuccessToast: (message: string) => void;
}

export function AppointmentModal({
  isOpen,
  defaultDepartment,
  onClose,
  onSuccessToast,
}: AppointmentModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1F18]/55 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-[28px] bg-white p-6 sm:p-8 shadow-2xl border border-[#DCE6DF]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close appointment modal"
          className="absolute right-5 top-5 w-9 h-9 rounded-full bg-[#F5F7F4] hover:bg-[#EAF3EE] text-[#4F5D57] hover:text-[#0D4A3A] flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5 pr-10">
          <div className="w-11 h-11 rounded-2xl bg-[#EAF3EE] text-[#0D4A3A] flex items-center justify-center shrink-0">
            <CalendarCheck className="w-5 h-5" />
          </div>
          <div>
            <h2
              id="appointment-modal-title"
              className="font-serif text-2xl sm:text-3xl text-[#111C18] leading-tight"
            >
              Book OPD Appointment
            </h2>
            <p className="text-xs sm:text-sm text-[#4F5D57]">
              Singh Life Care Hospital Pvt. Ltd. • OPD 8:30 AM – 6:30 PM
            </p>
          </div>
        </div>

        <AppointmentForm
          defaultDepartment={defaultDepartment}
          onSuccessToast={onSuccessToast}
          onCloseModal={onClose}
          compact
        />
      </div>
    </div>
  );
}
