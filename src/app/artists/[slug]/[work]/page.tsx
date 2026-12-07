import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { artists, getArtist, getWork, SITE } from "@/lib/content";
import WorkCard from "@/components/WorkCard";

type P = { params: Promise<{ slug: string; work: string }> };

export function generateStaticParams() {
  return artists.flatMap((a) => a.works.map((w) => ({ slug: a.slug, work: w.slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug, work } = await params;
  const a = getArtist(slug); const w = getWork(slug, work);
  if (!a || !w) return {};
  return {
    title: `${w.title} by ${a.name}`,
    description: w.description?.slice(0, 160) || `${w.title} by ${a.name}${w.medium ? `. ${w.medium}` : ""}. Available through Fine Art Society.`,
    openGraph: { images: [w.image] },
  };
}

export default async function WorkPage({ params }: P) {
  const { slug, work } = await params;
  const a = getArtist(slug); const w = getWork(slug, work);
  if (!a || !w) notFound();
  const more = a.works.filter((x) => x.slug !== w.slug).slice(0, 3);
  const facts: [string, string | undefined][] = [
    ["Year", w.year], ["Medium", w.medium], ["Dimensions", w.dimensions], ["Edition", w.edition], ["Collection", w.collection],
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: w.title,
    image: SITE.url + encodeURI(w.image),
    creator: { "@type": "Person", name: a.name },
    artMedium: w.medium,
    dateCreated: w.year,
    url: `${SITE.url}/artists/${a.slug}/${w.slug}`,
  };
  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="work-page">
        <div className="hang">
          <Image src={w.image} alt={`${w.title} by ${a.name}`} width={w.width} height={w.height} priority
            sizes="(max-width: 860px) 92vw, 720px" style={{ height: "auto" }} />
        </div>
        <div>
          <div className="crumbs"><Link href="/artists">Artists</Link> / <Link href={`/artists/${a.slug}`}>{a.name}</Link></div>
          <h1>{w.title}</h1>
          <div className="by"><Link href={`/artists/${a.slug}`}>{a.name}</Link></div>
          <dl className="facts">
            {facts.filter(([, v]) => v).map(([k, v]) => (<Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>))}
            <dt>Price</dt><dd>On request</dd>
          </dl>
          {w.description && <p>{w.description}</p>}
          <div className="actions">
            <Link className="btn" href={`/inquire?type=purchase&artist=${a.slug}&work=${w.slug}`}>Inquire about this work</Link>
          </div>
        </div>
      </section>
      {more.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="section-head"><h2>More from {a.name}</h2><Link href={`/artists/${a.slug}`}>All works</Link></div>
          <div className="works">{more.map((x) => <WorkCard key={x.slug} artist={a} work={x} showArtist={false} />)}</div>
        </section>
      )}
    </div>
  );
}
