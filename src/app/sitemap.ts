import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const paths = [
  "/",
  "/services",
  "/services/monthly-plan",
  "/services/projects",
  "/services/backup-and-cameras",
  "/private-ai",
  "/services/security-and-insurance",
  "/about",
  "/contact",
  "/quiz",
  "/church",
  "/privacy-policy",
  "/sms-terms",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
