import { MetadataRoute } from "next";
import { clinicInfo } from "@/data/clinic";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Disallow any future admin or private routes
        disallow: ["/api/", "/_next/", "/admin/"],
      },
    ],
    sitemap: `${clinicInfo.siteUrl}/sitemap.xml`,
    host: clinicInfo.siteUrl,
  };
}
