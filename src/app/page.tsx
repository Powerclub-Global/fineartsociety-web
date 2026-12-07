import Link from "next/link";
import Image from "next/image";
import { artists, events, selectedWorks, SITE } from "@/lib/content";
import ArtistCard from "@/components/ArtistCard";
import WorkCard from "@/components/WorkCard";

export default function Home() {
  const works = selectedWorks();
  const lead = works.find((w) => w.artist.slug === "inessa") ?? works[0];
  const featured = [...artists.filter((a) => a.featured), ...artists.filter((a) => !a.featured && a.works.length)].slice(0, 8);
  return (
    <>
      <div className="wrap">
        <section className="hero">
          <div>
            <h1>Fine Art Society</h1>
            <p className="lede">
              A gallery for fine art, luxury and crypto-era culture. We represent painters, sculptors and
              performers, and place their work with collectors, in person and in our virtual gallery.
            </p>
            <div className="actions">
              <Link className="btn" href="/artists">View the artists</Link>
              <a className="btn ghost" href={SITE.spatialUrl} target="_blank" rel="noopener">Enter the virtual gallery</a>
            </div>
          </div>
          <figure>
            <Link href={`/artists/${lead.artist.slug}/${lead.work.slug}`} style={{ textDecoration: "none" }}>
              <div className="hang">
                <Image src={lead.work.image} alt={`${lead.work.title} by ${lead.artist.name}`} width={lead.work.width} height={lead.work.height}
                  priority sizes="(max-width: 860px) 92vw, 560px" style={{ height: "auto" }} />
              </div>
              <figcaption><em>{lead.work.title}</em>, {lead.artist.name}{lead.work.medium ? `. ${lead.work.medium}` : ""}</figcaption>
            </Link>
          </figure>
        </section>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Artists</h2>
            <Link href="/artists">All {artists.length} artists</Link>
          </div>
          <div className="roster">
            {featured.map((a) => <ArtistCard key={a.slug} artist={a} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>Selected works</h2></div>
          <div className="works">
            {works.filter((w) => w !== lead).map(({ artist, work }) => (
              <WorkCard key={work.slug} artist={artist} work={work} />
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div>
            <h2>The virtual gallery</h2>
            <p>
              Walk the collection in our gallery on Spatial, from a browser, a phone or a headset.
            </p>
            <div className="actions">
              <a className="btn gold" href={SITE.spatialUrl} target="_blank" rel="noopener">Enter the virtual gallery</a>
            </div>
          </div>
          <Image src="/gallery.png" alt="Inside the Fine Art Society virtual gallery" width={1920} height={1080}
            sizes="(max-width: 860px) 92vw, 640px" style={{ width: "100%", height: "auto" }} />
        </div>
      </section>

      <section className="section" style={{ paddingTop: "clamp(56px, 8vw, 104px)" }}>
        <div className="wrap">
          <div className="section-head">
            <h2>Past events</h2>
            <Link href="/events">Watch the films</Link>
          </div>
          <ul className="list">
            {events.slice(0, 5).map((e) => (
              <li key={e.title + e.date}>
                <span className="when">{e.date}</span>
                <span>{e.title}</span>
                <span className="where">{e.location}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>For artists</h2>
          <div>
            <p className="lede">
              Representation with Fine Art Society is non-exclusive. We show your work, introduce it to
              collectors, put you in front of audiences at our events, and handle bookings.
            </p>
            <div className="actions"><Link className="btn ghost" href="/representation">About representation</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
