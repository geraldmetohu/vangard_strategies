import { MetadataRoute } from "next";
import { siteConfig } from "@/app/lib/site";

const routes = ["", "/about", "/services", "/sectors", "/contracts", "/faq", "/contact", "/privacy", "/cookies"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.domain}${route}`,
    lastModified: new Date("2026-05-05"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
