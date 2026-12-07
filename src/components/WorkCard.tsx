import Link from "next/link";
import Image from "next/image";
import type { Artist, Work } from "@/lib/content";

export default function WorkCard({ artist, work, showArtist = true }: { artist: Artist; work: Work; showArtist?: boolean }) {
  return (
    <figure className="work">
      <Link href={`/artists/${artist.slug}/${work.slug}`}>
        <div className="hang">
          <Image src={work.image} alt={`${work.title} by ${artist.name}`} width={work.width} height={work.height}
            sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 360px" style={{ height: "auto" }} />
        </div>
        <figcaption>
          <em>{work.title}</em>
          {showArtist && <><br />{artist.name}</>}
          {work.medium && <><br />{work.medium}</>}
        </figcaption>
      </Link>
    </figure>
  );
}
