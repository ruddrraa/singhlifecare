import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Singh Life Care Hospital Pvt. Ltd.",
    short_name: "Singh Life Care",
    description:
      "24x7 Advanced Multispecialty, Diagnostics & Emergency Care in Ghazipur, Uttar Pradesh. Empanelled under PM-JAY / Ayushman Bharat.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#0D4A3A",
    icons: [
      {
        src: "/images/logo.png",
        sizes: "500x500",
        type: "image/png",
      },
    ],
  };
}
