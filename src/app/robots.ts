import type { MetadataRoute } from "next";
import { Config } from "@/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/favicon.ico", "/icon-48.png", "/icon-96.png", "/icon-192.png", "/icon-512.png", "/icon.svg", "/apple-touch-icon.png"],
        disallow: ["/dashboard/", "/clients/", "/payments/", "/reports/", "/settings/", "/notifications/", "/api/"],
      },
      {
        userAgent: "Googlebot-Image",
        allow: ["/"],
      },
    ],
    host: Config.appUrl,
  };
}
