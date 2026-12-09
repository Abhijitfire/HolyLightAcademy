import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://holy-light-academy.vercel.app";
  const routes = [
    "",
    "/about",
    "/programmes",
    "/learning-approach",
    "/gallery",
    "/admissions",
    "/admissions/enquire",
    "/admissions/visit",
    "/notices",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
