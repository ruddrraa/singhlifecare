import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://singhlifecarehospital.com/sitemap.xml",
    host: "https://singhlifecarehospital.com",
  };
}
