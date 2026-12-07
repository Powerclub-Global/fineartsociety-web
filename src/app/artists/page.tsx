import type { Metadata } from "next";
import { artists } from "@/lib/content";
import ArtistCard from "@/components/ArtistCard";

export const metadata: Metadata = {
  title: "Artists",
  description: "The painters, sculptors and mixed-media artists represented by Fine Art Society.",
};

export default function ArtistsPage() {
  const sorted = [...artists].sort((a, b) => Number(b.featured) - Number(a.featured));
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head"><h1>Artists</h1></div>
        <p className="lede" style={{ marginBottom: 48 }}>
          Painters, sculptors and mixed-media artists represented by Fine Art Society. Select an artist to see
          their work and inquire about a piece.
        </p>
        <div className="roster">
          {sorted.map((a) => <ArtistCard key={a.slug} artist={a} />)}
        </div>
      </div>
    </section>
  );
}
