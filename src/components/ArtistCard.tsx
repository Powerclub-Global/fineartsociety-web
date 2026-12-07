import Link from "next/link";
import Image from "next/image";
import type { Artist } from "@/lib/content";

export default function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <Link href={`/artists/${artist.slug}`}>
      <div className="portrait">
        <Image src={artist.portrait} alt={artist.name} width={720} height={900} sizes="(max-width: 700px) 46vw, 280px" />
      </div>
      <div className="name">{artist.name}</div>
      <div className="meta">{artist.discipline}</div>
    </Link>
  );
}
