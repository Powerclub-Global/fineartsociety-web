import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { artists, getArtist, SITE } from "@/lib/content";
import WorkCard from "@/components/WorkCard";

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return artists.map((a) => ({ slug: a.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const a = getArtist((await params).slug);
  if (!a) return {};
  return {
    title: a.name,
    description: a.bio.slice(0, 160) || `${a.name}, represented by Fine Art Society.`,
    openGraph: { images: [a.portrait] },
  };
}

export default async function ArtistPage({ params }: P) {
  const a = getArtist((await params).slug);
  if (!a) notFound();
  const collections = [...new Set(a.works.map((w) => w.collection))];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: a.name,
    description: a.bio,
    image: SITE.url + a.portrait,
    url: `${SITE.url}/artists/${a.slug}`,
    affiliation: { "@type": "ArtGallery", name: SITE.name, url: SITE.url },
  };
  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="artist-head">
        <div className="portrait">
          <Image src={a.portrait} alt={a.name} width={760} height={950} priority sizes="(max-width: 760px) 92vw, 380px" />
        </div>
        <div>
          <div className="crumbs"><Link href="/artists">Artists</Link></div>
          <h1>{a.name}</h1>
          {a.bio && <p className="lede">{a.bio}</p>}
          <div className="actions">
            <Link className="btn" href={`/inquire?type=artist&artist=${a.slug}`}>Inquire about {a.name}</Link>
          </div>
        </div>
      </section>

      {collections.map((c) => (
        <section className="collection" key={c}>
          {collections.length > 1 && <h2>{c}</h2>}
          <div className="works">
            {a.works.filter((w) => w.collection === c).map((w) => (
              <WorkCard key={w.slug} artist={a} work={w} showArtist={false} />
            ))}
          </div>
        </section>
      ))}

      {a.works.length === 0 && (
        <p className="notice">New work from {a.name} is coming to the gallery. <Link href={`/inquire?type=artist&artist=${a.slug}`}>Ask about available pieces.</Link></p>
      )}

      {a.biography && a.biography !== a.bio && (
        <section className="section split" style={{ paddingTop: 64 }}>
          <h2>Biography</h2>
          <div className="narrow">
            {a.biography.split(/\n+/).map((para, i) => <p key={i}>{para}</p>)}
          </div>
        </section>
      )}
      <div style={{ height: 64 }} />
    </div>
  );
}
