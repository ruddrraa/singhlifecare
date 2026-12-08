import React from "react";
import { FAQS, HOSPITAL_INFO } from "@/data/hospitalData";

const SITE_URL = "https://singhlifecarehospital.com";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Hospital",
        "@id": `${SITE_URL}/#hospital`,
        name: HOSPITAL_INFO.name,
        alternateName: "Singh Life Care Hospital Ghazipur",
        url: SITE_URL,
        logo: `${SITE_URL}/images/logo.png`,
        image: [
          `${SITE_URL}/images/hospital/campus-main.jpg`,
          `${SITE_URL}/images/hospital/campus-nursing.jpg`,
          `${SITE_URL}/images/hospital/doctor-consultation.jpg`,
          `${SITE_URL}/images/hospital/medical-team.jpg`,
          `${SITE_URL}/images/hospital/hospital-entrance.jpg`,
        ],
        description:
          "24x7 Advanced Multispecialty, Diagnostics & Emergency Care in Ghazipur, Uttar Pradesh. Empanelled under Pradhan Mantri Jan Arogya Yojana (PM-JAY / Ayushman Bharat).",
        email: HOSPITAL_INFO.email,
        telephone: "+91-94152-09537",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91-94152-09537",
            contactType: "emergency",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+91-94152-81023",
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+91-548-2230877",
            contactType: "reception",
            areaServed: "IN",
          },
          {
            "@type": "ContactPoint",
            telephone: "+91-548-2231330",
            contactType: "reception",
            areaServed: "IN",
          },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Rajdepur Tiraha, Ganga Bridge Marg, Aamghat",
          addressLocality: "Ghazipur",
          addressRegion: "UP",
          postalCode: "233001",
          addressCountry: "IN",
        },
        location: [
          {
            "@type": "Place",
            name: "Singh Life Care Hospital Pvt. Ltd. — City Center",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Rajdepur Tiraha, Ganga Bridge Marg, Aamghat",
              addressLocality: "Ghazipur",
              addressRegion: "UP",
              postalCode: "233001",
              addressCountry: "IN",
            },
          },
          {
            "@type": "Place",
            name: "Singh Life Care Hospital & Nursing College — NH-97 Campus",
            address: {
              "@type": "PostalAddress",
              streetAddress: "National Highway 97 (NH-97), Rauza",
              addressLocality: "Ghazipur",
              addressRegion: "UP",
              postalCode: "233002",
              addressCountry: "IN",
            },
          },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ],
        medicalSpecialty: [
          "GeneralMedicine",
          "Orthopedic",
          "Pediatric",
          "Urologic",
          "Emergency",
        ],
        availableService: [
          { "@type": "MedicalProcedure", name: "24x7 Emergency & Trauma Care" },
          { "@type": "MedicalProcedure", name: "24x7 Dialysis Unit" },
          { "@type": "MedicalProcedure", name: "In-House Blood Bank" },
          { "@type": "MedicalProcedure", name: "CT / CAT Scan & Digital Ultrasound" },
          { "@type": "MedicalProcedure", name: "Pathology & Health Checkup Lab" },
          {
            "@type": "MedicalProcedure",
            name: "PM-JAY / Ayushman Bharat Cashless Treatment",
          },
        ],
        isAcceptingNewPatients: true,
        amenityFeature: [
          {
            "@type": "LocationFeatureSpecification",
            name: "Wheelchair accessible entrance, seating, and parking",
            value: true,
          },
        ],
      },
      {
        "@type": "Physician",
        "@id": `${SITE_URL}/#dr-rajesh-rai`,
        name: "Dr. Rajesh Rai",
        description: "MBBS, MD — Senior General Physician (OPD: 8:30 AM – 6:30 PM)",
        medicalSpecialty: "GeneralMedicine",
        worksFor: { "@id": `${SITE_URL}/#hospital` },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: HOSPITAL_INFO.name,
        publisher: { "@id": `${SITE_URL}/#hospital` },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "Singh Life Care Hospital Pvt. Ltd. | 24x7 Multispecialty & Emergency Care in Ghazipur",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#hospital` },
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
