import type { MetadataRoute } from "next";
import data from "../lib/content";
import { profile } from "../lib/profile";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/resume/",
    "/projects/",
    "/clicks/",
    "/hire/",
    ...data.projects.map((p) => `/projects/${p.slug}/`),
  ].map((path) => ({ url: new URL(path, profile.website).href }));
}
