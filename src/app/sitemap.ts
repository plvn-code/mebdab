import type { MetadataRoute } from "next";
import { offers, projects } from "@/lib/data";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => ({ url: site.url + p, lastModified: new Date() });
  return [u("/"), u("/oferta"), u("/realizacje"), u("/o-nas"), u("/kontakt"), ...offers.map((o) => u(`/oferta/${o.slug}`)), ...projects.map((p) => u(`/realizacje/${p.slug}`))];
}
