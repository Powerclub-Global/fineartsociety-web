import { notFound, permanentRedirect } from "next/navigation";
import { findByLegacyName } from "@/lib/content";

/** Old URLs: /artist/INESSA, /artist/DO%20WHAT%20YOU%20LOVE → /artists/<slug> */
export default async function LegacyArtist({ params }: { params: Promise<{ name: string }> }) {
  const a = findByLegacyName(decodeURIComponent((await params).name));
  if (!a) notFound();
  permanentRedirect(`/artists/${a.slug}`);
}
