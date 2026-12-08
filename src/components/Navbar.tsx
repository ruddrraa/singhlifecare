"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Phone, MapPin, Menu, X, ArrowRight, Clock } from "lucide-react";
import { HOSPITAL_INFO } from "@/data/hospitalData";

interface NavbarProps {
  onOpenBooking: (defaultDept?: string) => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Specialities", href: "#specialities" },
  { label: "Facilities", href: "#facilities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Doctors", href: "#doctors" },
  { label: "Ayushman Bharat", href: "#ayushman" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Info Bar matching designreference.png deep forest palette */}
      <div className="bg-[#0D4A3A] text-white text-xs sm:text-[13px] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={HOSPITAL_INFO.emergencyPhones[0].href}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#EAF3EE] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#EAF3EE]" />
              <span>
                24/7 Emergency Helpline:{" "}
                {HOSPITAL_INFO.emergencyPhones[0].display}
              </span>
            </a>

            <span className="hidden md:inline text-white/30">|</span>

            <a
              href={HOSPITAL_INFO.landlines[0].href}
              className="hidden sm:inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors"
            >
              <span>Landline: {HOSPITAL_INFO.landlines[0].display}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors text-xs"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0 text-[#EAF3EE]" />
              <span>Rajdepur Tiraha &amp; Rauza (NH-97), Ghazipur</span>
            </a>
            <span className="hidden lg:inline-flex items-center gap-1 text-white/80 text-xs">
              <Clock className="w-3.5 h-3.5 text-[#EAF3EE]" />
              OPD: 8:30 AM – 6:30 PM
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <nav
        aria-label="Primary Navigation"
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_6px_24px_rgba(13,74,58,0.07)] border-b border-[#EAF3EE]"
            : "bg-[#F5F7F4]/95 backdrop-blur-sm border-b border-[#E7ECE8]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
          >
            <Image
              src="/images/logo.png"
              alt="Singh Life Care Hospital Crest"
              width={44}
              height={44}
              priority
              className="w-10 h-10 sm:w-11 sm:h-11 object-contain rounded-full border border-[#DCE6DF] bg-white p-0.5 group-hover:scale-105 transition-transform"
            />
            <div className="leading-tight">
              <span className="font-serif text-xl sm:text-2xl tracking-tight text-[#111C18] block">
                Singh Life Care
              </span>
              <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-[#4F5D57] block">
                Hospital Pvt. Ltd. • Ghazipur
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden xl:flex items-center gap-5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#4F5D57] hover:text-[#0D4A3A] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#0D4A3A] hover:after:w-full after:transition-all after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="hidden sm:inline-flex items-center gap-2.5 bg-[#0D4A3A] hover:bg-[#09382B] text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all duration-200 active:scale-[0.98]"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DCE6DF] bg-white text-[#0D4A3A] hover:bg-[#EAF3EE] transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-[#E7ECE8] shadow-lg">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#111C18] hover:bg-[#EAF3EE] hover:text-[#0D4A3A] transition-colors"
                >
                  {item.label}
                </a>
              ))}

              <div className="pt-3 mt-2 border-t border-[#E7ECE8] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0D4A3A] text-white text-sm font-medium px-4 py-3 rounded-full"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={HOSPITAL_INFO.emergencyPhones[0].href}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#EAF3EE] text-[#0D4A3A] text-sm font-medium px-4 py-3 rounded-full"
                >
                  <Phone className="w-4 h-4" />
                  <span>
                    Emergency: {HOSPITAL_INFO.emergencyPhones[0].display}
                  </span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
