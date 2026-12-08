export interface Speciality {
  id: string;
  name: string;
  description: string;
  highlights: string[];
  accentBg: string;
  iconName:
    | "stethoscope"
    | "bone"
    | "baby"
    | "activity"
    | "flame"
    | "scissors";
}

export interface Facility {
  id: string;
  title: string;
  subtitle: string;
  details: string;
  badge: string;
  iconName:
    | "droplets"
    | "heartPulse"
    | "scan"
    | "microscope"
    | "bed"
    | "accessibility";
}

export interface Doctor {
  id: string;
  name: string;
  qualification: string;
  role: string;
  department: string;
  opdTiming: string;
  status: "Available" | "Consultant Slot";
  bio: string;
  isFeatured?: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  location: string;
  caption: string;
}

export const HOSPITAL_INFO = {
  name: "Singh Life Care Hospital Pvt. Ltd.",
  shortName: "Singh Life Care",
  tagline: "24x7 Advanced Multispecialty, Diagnostics & Emergency Care in Ghazipur",
  email: "singhlifecarehospital@gmail.com",
  emergencyPhones: [
    { display: "+91 94152 09537", href: "tel:+919415209537", raw: "919415209537" },
    { display: "+91 94152 81023", href: "tel:+919415281023", raw: "919415281023" },
  ],
  landlines: [
    { display: "(0548) 2230877", href: "tel:+915482230877" },
    { display: "(0548) 2231330", href: "tel:+915482231330" },
  ],
  operatingHours: {
    overall: "Open 24 Hours, 7 Days a Week",
    opd: "8:30 AM – 6:30 PM",
    emergency: "24x7 Round-the-Clock",
  },
  branches: [
    {
      id: "city-center",
      label: "Rajdepur Tiraha (City Center)",
      shortLabel: "Rajdepur Tiraha",
      title: "Branch 1 — City Center",
      name: "Singh Life Care Hospital Pvt. Ltd.",
      address:
        "Rajdepur Tiraha, Ganga Bridge Marg, Aamghat, Ghazipur, Uttar Pradesh - 233001",
      highlights: ["24x7 Emergency & Trauma", "OPD & Diagnostics", "Wheelchair Accessible"],
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Rajdepur+Tiraha+Ganga+Bridge+Marg+Aamghat+Ghazipur+Uttar+Pradesh+233001&t=&z=15&ie=UTF8&iwloc=&output=embed",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=Rajdepur+Tiraha+Ganga+Bridge+Marg+Aamghat+Ghazipur+233001",
    },
    {
      id: "nh97-rauza",
      label: "NH-97 Rauza (Hospital & Nursing College)",
      shortLabel: "Rauza (NH-97)",
      title: "Branch 2 — NH-97 Campus",
      name: "Singh Life Care Hospital & Nursing College",
      address:
        "National Highway 97 (NH-97), Rauza, Ghazipur, Uttar Pradesh - 233002",
      highlights: [
        "Hospital & Nursing College Campus",
        "Highway Trauma & Critical Care",
        "AC & Non-AC Inpatient Wards",
      ],
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Rauza+NH+97+Ghazipur+Uttar+Pradesh+233002&t=&z=14&ie=UTF8&iwloc=&output=embed",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=Rauza+NH-97+Ghazipur+Uttar+Pradesh+233002",
    },
  ],
};

export const TRUST_STRIP_ITEMS = [
  {
    title: "24x7 Emergency & Trauma",
    subtitle: "Immediate critical care & rapid triage",
  },
  {
    title: "PM-JAY / Ayushman Bharat Empanelled",
    subtitle: "Cashless treatment for eligible cards",
  },
  {
    title: "In-House CT Scan & Blood Bank",
    subtitle: "Dialysis, Pathology & Digital Ultrasound",
  },
  {
    title: "100% Wheelchair Accessible",
    subtitle: "Step-free entrance, seating & parking",
  },
];

export const SPECIALITIES: Speciality[] = [
  {
    id: "general-medicine",
    name: "General Medicine",
    description:
      "Comprehensive internal medicine for fever, dengue, infections, chronic illness management, and preventive health checkups.",
    highlights: ["Fever & Dengue Care", "Diabetes & BP", "Preventive Checkups"],
    accentBg: "bg-[#EFF6F1]",
    iconName: "stethoscope",
  },
  {
    id: "orthopaedics",
    name: "Orthopaedics",
    description:
      "Dedicated bone and joint care, accident fracture stabilization, sports injuries, and orthopaedic trauma management.",
    highlights: ["Fracture & Trauma", "Joint Pain Care", "Post-Injury Rehab"],
    accentBg: "bg-[#EFF4F7]",
    iconName: "bone",
  },
  {
    id: "paediatrics",
    name: "Paediatrics",
    description:
      "Compassionate child healthcare from newborn wellness and growth monitoring to routine immunizations and acute illness care.",
    highlights: ["Child Healthcare", "Immunizations", "Paediatric OPD"],
    accentBg: "bg-[#F2F7F4]",
    iconName: "baby",
  },
  {
    id: "urology",
    name: "Urology",
    description:
      "Specialized kidney, bladder, and urinary tract care coordinated closely with our in-house diagnostic and 24x7 dialysis unit.",
    highlights: ["Kidney Care", "Urinary Tract", "Stone & Prostate"],
    accentBg: "bg-[#FAF6EC]",
    iconName: "activity",
  },
  {
    id: "emergency-burns",
    name: "Emergency & Burns Management",
    description:
      "Round-the-clock critical care, rapid trauma resuscitation, burns management, and immediate medical first aid.",
    highlights: ["24x7 Critical Care", "Burns Unit", "Rapid First Aid"],
    accentBg: "bg-[#EFF6F1]",
    iconName: "flame",
  },
  {
    id: "minor-ambulatory",
    name: "Minor Ambulatory & Day Care",
    description:
      "Safe, efficient same-day outpatient procedures, dressing, suturing, and monitored day-care recovery rooms.",
    highlights: ["Same-Day Discharge", "Day Care Beds", "Outpatient Procedures"],
    accentBg: "bg-[#EFF4F7]",
    iconName: "scissors",
  },
];

export const FACILITIES: Facility[] = [
  {
    id: "dialysis",
    title: "24x7 Dialysis Unit",
    subtitle: "Continuous Renal Support",
    details:
      "Dedicated round-the-clock haemodialysis care supervised by trained clinical staff for acute and maintenance patients.",
    badge: "Open 24x7",
    iconName: "droplets",
  },
  {
    id: "blood-bank",
    title: "In-House Blood Bank",
    subtitle: "Safe & Screened Supply",
    details:
      "On-campus blood storage and cross-matching support ensuring immediate availability during emergencies and surgeries.",
    badge: "On-Site Support",
    iconName: "heartPulse",
  },
  {
    id: "ct-ultrasound",
    title: "CT / CAT Scan & Digital Ultrasound",
    subtitle: "High-Precision Imaging",
    details:
      "Fast, accurate cross-sectional CT imaging and digital ultrasound diagnostics under one roof to avoid external delays.",
    badge: "Rapid Reporting",
    iconName: "scan",
  },
  {
    id: "pathology",
    title: "Pathology & Health Checkup Lab",
    subtitle: "Full Body Screening",
    details:
      "Comprehensive haematology, biochemistry, infection panels, and preventive full-body health checkup packages.",
    badge: "Complete Diagnostics",
    iconName: "microscope",
  },
  {
    id: "wards",
    title: "AC & Non-AC Inpatient Wards",
    subtitle: "General Beds & Day Care",
    details:
      "Clean, well-ventilated AC and Non-AC general beds along with comfortable Day Care rooms for short-stay recovery.",
    badge: "AC & Non-AC",
    iconName: "bed",
  },
  {
    id: "accessibility",
    title: "Wheelchair Accessible Campus",
    subtitle: "Entrance, Seating & Parking",
    details:
      "Thoughtfully designed step-free ramps, accessible waiting seating, and convenient patient drop-off and parking.",
    badge: "100% Accessible",
    iconName: "accessibility",
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: "dr-rajesh-rai",
    name: "Dr. Rajesh Rai",
    qualification: "MBBS, MD — Senior General Physician",
    role: "Senior General Physician",
    department: "General Medicine",
    opdTiming: "8:30 AM – 6:30 PM",
    status: "Available",
    bio: "Leads General Medicine OPD consultations for acute fevers, dengue, infectious diseases, chronic metabolic care, and preventive health evaluations.",
    isFeatured: true,
  },
  {
    id: "orthopaedic-consultant",
    name: "Specialist Orthopaedic Consultant",
    qualification: "MS / DNB Orthopaedics — Bone & Trauma Care",
    role: "Orthopaedic & Trauma Specialist",
    department: "Orthopaedics",
    opdTiming: "8:30 AM – 6:30 PM",
    status: "Consultant Slot",
    bio: "Provides expert evaluation for fractures, joint pain, bone trauma, and post-accident orthopaedic stabilization.",
    isFeatured: false,
  },
  {
    id: "paediatric-consultant",
    name: "Paediatric & Critical Care Specialist",
    qualification: "MD / DCH Paediatrics — Child & Critical Care",
    role: "Paediatric & Critical Care Specialist",
    department: "Paediatrics",
    opdTiming: "8:30 AM – 6:30 PM",
    status: "Consultant Slot",
    bio: "Dedicated to infant and child health, routine immunization schedules, paediatric infections, and acute critical care support.",
    isFeatured: false,
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "campus-main",
    src: "/images/hospital/campus-main.jpg",
    title: "Singh Life Care Hospital Main Building",
    location: "Rajdepur Tiraha, Ghazipur",
    caption:
      "Main hospital building featuring Hi-Tech Pathology, Digital X-Ray, and 24x7 emergency reception.",
  },
  {
    id: "campus-nursing",
    src: "/images/hospital/campus-nursing.jpg",
    title: "Hospital & Nursing College Campus",
    location: "NH-97 Rauza, Ghazipur",
    caption:
      "Singh Life Care Hospital Pvt. Ltd. & Nursing & Paramedical School complex with diagnostic & dialysis wing.",
  },
  {
    id: "doctor-consultation",
    src: "/images/hospital/doctor-consultation.jpg",
    title: "OPD Consultation Chamber",
    location: "Outpatient Department",
    caption:
      "Dedicated physician consultation room equipped for attentive, unhurried patient evaluations.",
  },
  {
    id: "medical-team",
    src: "/images/hospital/medical-team.jpg",
    title: "Clinical & Campus Care Team",
    location: "Singh Life Care Campus",
    caption:
      "Our doctors, nursing faculty, and hospital operations team committed to Ghazipur healthcare.",
  },
  {
    id: "hospital-entrance",
    src: "/images/hospital/hospital-entrance.jpg",
    title: "Main Entrance & Patient Helpdesk",
    location: "Ganga Bridge Marg, Ghazipur",
    caption:
      "Accessible main hospital gate with clear patient information desk and wheelchair-friendly entry.",
  },
];

export const APPOINTMENT_DEPARTMENTS = [
  "General Medicine (Dr. Rajesh Rai)",
  "Orthopaedics",
  "Paediatrics",
  "Urology",
  "Emergency & Burns Management",
  "Minor Ambulatory & Day Care",
  "Diagnostics (CT Scan / Dialysis / Pathology)",
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "Is Singh Life Care Hospital open 24x7 for emergencies in Ghazipur?",
    answer:
      "Yes. Singh Life Care Hospital Pvt. Ltd. operates 24 hours a day, 7 days a week for emergency and trauma care, burns management, and dialysis. Call our 24x7 emergency helplines at +91 94152 09537 or +91 94152 81023, or landline (0548) 2230877.",
  },
  {
    question: "What are the OPD timings and how can I consult Dr. Rajesh Rai?",
    answer:
      "Standard OPD consultations run daily from 8:30 AM to 6:30 PM. Dr. Rajesh Rai (MBBS, MD — Senior General Physician) is available during OPD hours. You can book online through our appointment form or directly via WhatsApp at +91 94152 09537.",
  },
  {
    question: "Is Ayushman Bharat (PM-JAY) cashless treatment accepted?",
    answer:
      "Yes. Singh Life Care Hospital Pvt. Ltd. is officially empanelled under Pradhan Mantri Jan Arogya Yojana (PM-JAY / Ayushman Bharat). Please carry your valid PM-JAY Ayushman Card along with a government photo ID (such as Aadhaar Card) to the hospital helpdesk for cashless eligibility verification.",
  },
  {
    question: "Where are Singh Life Care Hospital campuses located in Ghazipur?",
    answer:
      "We serve patients across two Ghazipur campuses: our City Center Hospital at Rajdepur Tiraha, Ganga Bridge Marg, Aamghat, Ghazipur - 233001, and our Highway Campus (Singh Life Care Hospital & Nursing College) at National Highway 97 (NH-97), Rauza, Ghazipur - 233002.",
  },
  {
    question: "Which diagnostic and accessibility facilities are available on-site?",
    answer:
      "Our hospital provides an in-house 24x7 Dialysis Unit, Blood Bank, CT / CAT Scan, Digital Ultrasound, Pathology & Full Body Health Checkup Lab, plus AC and Non-AC inpatient wards and Day Care rooms. Both campuses feature wheelchair-accessible entrances, seating, and parking.",
  },
];

