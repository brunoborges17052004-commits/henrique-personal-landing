import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/sobre"].map((path) => ({ url: `${site.url}${path}` }));
}
