import type { MetadataRoute } from "next";
import { artists, performers, SITE } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => SITE.url + p;
  return [
    ...["", "/artists", "/events", "/about", "/representation", "/inquire"].map((p) => ({ url: u(p) })),
    ...(performers.some((p) => p.published) ? [{ url: u("/music") }] : []),
    ...performers.filter((p) => p.published).map((p) => ({ url: u(`/music/${p.slug}`) })),
    ...artists.map((a) => ({ url: u(`/artists/${a.slug}`) })),
    ...artists.flatMap((a) => a.works.map((w) => ({ url: u(`/artists/${a.slug}/${w.slug}`) }))),
  ];
}
