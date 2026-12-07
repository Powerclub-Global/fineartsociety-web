import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { performers } from "@/lib/content";

export const metadata: Metadata = {
  title: "Music",
  description: "DJs and performers represented by Fine Art Society for events, venues and brands.",
};

export default function MusicPage() {
  if (performers.length === 0) notFound();
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head"><h1>Music</h1></div>
        <p className="lede" style={{ marginBottom: 48 }}>
          DJs and performers represented by Fine Art Society. Book them for events, venues and brand
          experiences through a single inquiry.
        </p>
        <ul className="list">
          {performers.map((p) => (
            <li key={p.slug}>
              <span className="when">{p.discipline}, {p.city}</span>
              <span>
                <Link href={`/music/${p.slug}`}>{p.name}</Link>
                {!p.published && <span className="draft-flag">Draft, preview only</span>}
              </span>
              <span className="where"><Link href={`/inquire?type=booking&performer=${p.slug}`}>Book</Link></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
