# Singh Life Care Hospital Pvt. Ltd.

Official web application for **Singh Life Care Hospital Pvt. Ltd.** (`https://singhlifecarehospital.com`) — 24x7 Advanced Multispecialty, Diagnostics & Emergency Care in Ghazipur, Uttar Pradesh.

## Hospital Information

- **Operating Hours:** Open 24 Hours, 7 Days a Week (OPD Standard Hours: 8:30 AM – 6:30 PM)
- **City Center Campus:** Rajdepur Tiraha, Ganga Bridge Marg, Aamghat, Ghazipur, Uttar Pradesh - 233001
- **Highway Campus:** Singh Life Care Hospital & Nursing College, National Highway 97 (NH-97), Rauza, Ghazipur, Uttar Pradesh - 233002
- **24x7 Emergency & Helpline:** `+91 94152 09537`, `+91 94152 81023`
- **Landlines:** `(0548) 2230877`, `(0548) 2231330`
- **Email:** `singhlifecarehospital@gmail.com`
- **Insurance Empanelment:** Pradhan Mantri Jan Arogya Yojana (PM-JAY / Ayushman Bharat)

## Tech Stack

- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Typography:** `Instrument Serif` & `Roboto` (`next/font/google`)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Production Build

```bash
npm run build
npm run start
```

## Project Structure

```text
├── public/images/
│   ├── logo.png                    # Hospital crest
│   └── hospital/                   # Campus, OPD, and team photographs
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Fonts, metadata, OpenGraph, JSON-LD mount
│   │   ├── page.tsx                # Main landing page & booking modal state
│   │   ├── globals.css             # Base typography & scroll-reveal styles
│   │   ├── robots.ts               # /robots.txt
│   │   ├── sitemap.ts              # /sitemap.xml
│   │   └── manifest.ts             # /manifest.webmanifest
│   ├── components/
│   │   ├── Navbar.tsx              # Emergency/info bar & sticky navigation
│   │   ├── HeroSection.tsx         # Hero, campus photos & trust strip
│   │   ├── AboutSection.tsx        # Hospital overview & key highlights
│   │   ├── SpecialitiesSection.tsx # Clinical departments grid
│   │   ├── FacilitiesSection.tsx   # Dialysis, Blood Bank, CT Scan, Pathology, Wards
│   │   ├── GallerySection.tsx      # 5-photo campus gallery with lightbox
│   │   ├── DoctorsSection.tsx      # Dr. Rajesh Rai & specialist slots
│   │   ├── AyushmanBanner.tsx      # PM-JAY cashless treatment banner
│   │   ├── AppointmentForm.tsx     # OPD confirmation & WhatsApp booking
│   │   ├── AppointmentSection.tsx  # Inline appointment section
│   │   ├── AppointmentModal.tsx    # Interactive booking modal
│   │   ├── FaqSection.tsx          # Patient FAQs
│   │   ├── ContactFooter.tsx       # Dual-branch cards, Google Map & footer
│   │   ├── ScrollReveal.tsx        # IntersectionObserver scroll animations
│   │   └── StructuredData.tsx      # Schema.org JSON-LD (Hospital, Physician, FAQPage)
│   └── data/
│       └── hospitalData.ts         # Verified hospital data, services, doctors & FAQs
├── next.config.ts                  # Image optimization (AVIF/WebP) & security headers
└── vercel.json                     # Vercel Next.js config & BOM1 region
```

## Deployment & SEO

Configured for **Vercel** (`vercel.json`, `next/image` AVIF/WebP optimization, security and static cache headers) with canonical metadata targeting `https://singhlifecarehospital.com`, automated `/sitemap.xml` and `/robots.txt`, and Schema.org structured data (`Hospital`, `Physician`, `WebSite`, `FAQPage`).
