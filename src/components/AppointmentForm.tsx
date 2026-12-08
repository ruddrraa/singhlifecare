"use client";

import React, { useState, useEffect } from "react";
import {
  Calendar,
  User,
  Phone,
  Building2,
  Stethoscope,
  FileText,
  CheckCircle2,
  MessageCircle,
  AlertCircle,
} from "lucide-react";
import { APPOINTMENT_DEPARTMENTS, HOSPITAL_INFO } from "@/data/hospitalData";

interface AppointmentFormProps {
  defaultDepartment?: string;
  onSuccessToast?: (message: string) => void;
  onCloseModal?: () => void;
  compact?: boolean;
}

export function AppointmentForm({
  defaultDepartment,
  onSuccessToast,
  onCloseModal,
  compact = false,
}: AppointmentFormProps) {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [branch, setBranch] = useState(HOSPITAL_INFO.branches[0].label);
  const [department, setDepartment] = useState(
    defaultDepartment || APPOINTMENT_DEPARTMENTS[0]
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submittedData, setSubmittedData] = useState<{
    fullName: string;
    mobile: string;
    branch: string;
    department: string;
    preferredDate: string;
  } | null>(null);

  useEffect(() => {
    if (defaultDepartment) {
      const matched = APPOINTMENT_DEPARTMENTS.find((d) =>
        d.toLowerCase().includes(defaultDepartment.toLowerCase())
      );
      setDepartment(matched || defaultDepartment);
    }
  }, [defaultDepartment]);

  const validate = () => {
    if (!fullName.trim()) {
      setError("Please enter the patient's full name.");
      return false;
    }
    const cleanDigits = mobile.replace(/\D/g, "");
    if (cleanDigits.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return false;
    }
    if (!preferredDate) {
      setError("Please select a preferred appointment date.");
      return false;
    }
    setError("");
    return true;
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      branch,
      department,
      preferredDate,
    };

    setSubmittedData(payload);
    if (onSuccessToast) {
      onSuccessToast(
        `Appointment request received for ${payload.fullName} (${payload.department}) on ${payload.preferredDate}. Our Ghazipur desk will call ${payload.mobile} shortly.`
      );
    }
  };

  const handleWhatsAppBooking = () => {
    if (!validate()) return;

    const message = [
      `*OPD Appointment Request — Singh Life Care Hospital*`,
      `Patient Name: ${fullName.trim()}`,
      `Mobile: ${mobile.trim()}`,
      `Preferred Branch: ${branch}`,
      `Department: ${department}`,
      `Preferred Date: ${preferredDate}`,
      notes.trim() ? `Symptoms / Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/919415209537?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (submittedData) {
    return (
      <div className="rounded-2xl bg-[#EFF5F0] border border-[#CFE0D6] p-6 sm:p-7 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#0D4A3A] text-white flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#111C18]">
          Appointment Request Confirmed
        </h3>
        <p className="text-sm text-[#4F5D57] max-w-md mx-auto leading-relaxed">
          Thank you, <strong>{submittedData.fullName}</strong>. Your OPD request
          for <strong>{submittedData.department}</strong> at{" "}
          <strong>{submittedData.branch}</strong> on{" "}
          <strong>{submittedData.preferredDate}</strong> has been logged. Our
          helpdesk will confirm via <strong>{submittedData.mobile}</strong>.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              setFullName("");
              setMobile("");
              setNotes("");
            }}
            className="text-sm font-medium text-[#0D4A3A] bg-white border border-[#CFE0D6] px-5 py-2.5 rounded-full hover:bg-[#EAF3EE] transition-colors"
          >
            Book Another Appointment
          </button>
          {onCloseModal && (
            <button
              type="button"
              onClick={onCloseModal}
              className="text-sm font-medium text-white bg-[#0D4A3A] px-5 py-2.5 rounded-full hover:bg-[#09382B] transition-colors"
            >
              Done
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleConfirm} className="space-y-4" noValidate>
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl bg-[#FAF6EC] border border-[#E5D7B7] px-4 py-2.5 text-xs sm:text-sm text-[#7A4B11]"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-[#111C18] mb-1.5">
            Patient Full Name *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-[#4F5D57] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Ramesh Kumar Singh"
              className="w-full rounded-xl border border-[#DCE6DF] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#111C18] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0D4A3A]/20 focus:border-[#0D4A3A]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#111C18] mb-1.5">
            Mobile Number *
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-[#4F5D57] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="tel"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className="w-full rounded-xl border border-[#DCE6DF] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#111C18] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0D4A3A]/20 focus:border-[#0D4A3A]"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-[#111C18] mb-1.5">
            Select Branch *
          </label>
          <div className="relative">
            <Building2 className="w-4 h-4 text-[#4F5D57] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="w-full rounded-xl border border-[#DCE6DF] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#111C18] focus:outline-none focus:ring-2 focus:ring-[#0D4A3A]/20 focus:border-[#0D4A3A]"
            >
              {HOSPITAL_INFO.branches.map((b) => (
                <option key={b.id} value={b.label}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#111C18] mb-1.5">
            Department / Service *
          </label>
          <div className="relative">
            <Stethoscope className="w-4 h-4 text-[#4F5D57] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full rounded-xl border border-[#DCE6DF] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#111C18] focus:outline-none focus:ring-2 focus:ring-[#0D4A3A]/20 focus:border-[#0D4A3A]"
            >
              {APPOINTMENT_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div
        className={
          compact ? "space-y-4" : "grid grid-cols-1 sm:grid-cols-2 gap-4"
        }
      >
        <div>
          <label className="block text-xs font-medium text-[#111C18] mb-1.5">
            Preferred Date *
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-[#4F5D57] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="date"
              required
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full rounded-xl border border-[#DCE6DF] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#111C18] focus:outline-none focus:ring-2 focus:ring-[#0D4A3A]/20 focus:border-[#0D4A3A]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#111C18] mb-1.5">
            Symptoms / Notes (Optional)
          </label>
          <div className="relative">
            <FileText className="w-4 h-4 text-[#4F5D57] absolute left-3.5 top-3" />
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Fever since 2 days, CT scan enquiry"
              className="w-full rounded-xl border border-[#DCE6DF] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#111C18] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0D4A3A]/20 focus:border-[#0D4A3A]"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 bg-[#0D4A3A] hover:bg-[#09382B] text-white text-sm font-medium px-5 py-3 rounded-full shadow-sm transition-all"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Confirm Appointment</span>
        </button>

        <button
          type="button"
          onClick={handleWhatsAppBooking}
          className="inline-flex items-center justify-center gap-2 bg-[#EAF3EE] hover:bg-[#DCECE3] text-[#0D4A3A] border border-[#CFE0D6] text-sm font-medium px-5 py-3 rounded-full transition-all"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Book Directly via WhatsApp</span>
        </button>
      </div>
    </form>
  );
}
