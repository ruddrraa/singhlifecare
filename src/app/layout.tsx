import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Roboto } from "next/font/google";
import { StructuredData } from "@/components/StructuredData";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const SITE_URL = "https://singhlifecarehospital.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D4A3A",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Singh Life Care Hospital Pvt. Ltd. | 24x7 Multispecialty & Emergency Hospital in Ghazipur",
    template: "%s | Singh Life Care Hospital Ghazipur",
  },
  description:
    "Singh Life Care Hospital Pvt. Ltd. in Ghazipur, Uttar Pradesh — 24x7 Emergency & Trauma Care, Dr. Rajesh Rai (MD General Physician), Orthopaedics, Paediatrics, Urology, CT Scan, 24x7 Dialysis, In-House Blood Bank & PM-JAY Ayushman Bharat Cashless Treatment.",
  keywords: [
    "Singh Life Care Hospital",
    "Singh Life Care Hospital Ghazipur",
    "singhlifecarehospital.com",
    "Best Hospital in Ghazipur",
    "24x7 Emergency Hospital in Ghazipur",
    "Ayushman Bharat Hospital Ghazipur",
    "PM-JAY Empanelled Hospital Ghazipur",
    "Dr Rajesh Rai Physician Ghazipur",
    "CT Scan in Ghazipur",
    "24x7 Dialysis in Ghazipur",
    "Blood Bank Ghazipur",
    "Rajdepur Tiraha Hospital Ghazipur",
    "NH-97 Rauza Hospital Ghazipur",
    "Singh Life Care Nursing College Ghazipur",
  ],
  authors: [{ name: "Singh Life Care Hospital Pvt. Ltd.", url: SITE_URL }],
  creator: "Singh Life Care Hospital Pvt. Ltd.",
  publisher: "Singh Life Care Hospital Pvt. Ltd.",
  category: "Medical & Healthcare",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Singh Life Care Hospital Pvt. Ltd.",
    title:
      "Singh Life Care Hospital Pvt. Ltd. | 24x7 Multispecialty, Diagnostics & Emergency Care in Ghazipur",
    description:
      "Trusted, affordable 24x7 multispecialty hospital in Ghazipur (Rajdepur Tiraha & NH-97 Rauza). Emergency & trauma, CT Scan, 24x7 Dialysis, Blood Bank, and PM-JAY / Ayushman Bharat cashless care.",
    images: [
      {
        url: "/images/hospital/campus-main.jpg",
        width: 1024,
        height: 677,
        alt: "Singh Life Care Hospital Pvt. Ltd. Main Building in Ghazipur",
      },
      {
        url: "/images/hospital/campus-nursing.jpg",
        width: 1024,
        height: 677,
        alt: "Singh Life Care Hospital & Nursing College Campus at NH-97 Rauza, Ghazipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Singh Life Care Hospital Pvt. Ltd. | 24x7 Multispecialty Hospital in Ghazipur",
    description:
      "24x7 Emergency & Trauma, In-House CT Scan, Dialysis, Blood Bank, Dr. Rajesh Rai (MD), and PM-JAY Ayushman Bharat Cashless Treatment in Ghazipur.",
    images: ["/images/hospital/campus-main.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${roboto.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased bg-white text-[#111C18] selection:bg-[#EAF3EE] selection:text-[#0D4A3A]">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
