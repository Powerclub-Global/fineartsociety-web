import { notFound, permanentRedirect } from "next/navigation";
import { findByLegacyWork } from "@/lib/content";

/** Old URLs: /fineart/<seoTag>?artistName=… → /artists/<artist>/<work> */
export default async function LegacyWork({ params }: { params: Promise<{ id: string }> }) {
  const hit = findByLegacyWork(decodeURIComponent((await params).id));
  if (!hit) notFound();
  permanentRedirect(`/artists/${hit.artist.slug}/${hit.work.slug}`);
}
