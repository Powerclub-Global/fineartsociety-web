import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPerformer, performers } from "@/lib/content";

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return performers.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = getPerformer((await params).slug);
  return p ? { title: `${p.name}, ${p.discipline}`, description: p.bio?.slice(0, 160) ?? `Book ${p.name} through Fine Art Society.` } : {};
}

/** SoundCloud / Mixcloud links become an embedded player. */
function mixEmbed(url: string) {
  if (url.includes("soundcloud.com"))
    return `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%239c7c3e&visual=false`;
  if (url.includes("mixcloud.com"))
    return `https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&feed=${encodeURIComponent(new URL(url).pathname)}`;
  return null;
}

export default async function PerformerPage({ params }: P) {
  const p = getPerformer((await params).slug);
  if (!p) notFound();
  const embed = p.mix ? mixEmbed(p.mix) : null;
  return (
    <div className="wrap">
      <section className="artist-head">
        <div className="portrait">
          {p.portrait && <Image src={p.portrait} alt={p.name} width={760} height={950} priority sizes="(max-width: 760px) 92vw, 380px" />}
        </div>
        <div>
          <div className="crumbs"><Link href="/music">Music</Link></div>
          <h1>{p.name}{!p.published && <span className="draft-flag">Draft, preview only</span>}</h1>
          <p className="ui muted">{p.discipline}, {p.city}{p.genres.length ? `. ${p.genres.join(", ")}` : ""}</p>
          {p.bio ? <p className="lede">{p.bio}</p> : <p className="notice">Profile in progress: bio, photos and a mix are on the way.</p>}
          {embed && <iframe title={`${p.name} mix`} src={embed} width="100%" height="166" style={{ border: 0, marginTop: 16 }} loading="lazy" allow="autoplay" />}
          <div className="actions">
            <Link className="btn" href={`/inquire?type=booking&performer=${p.slug}`}>Request a booking</Link>
            {p.instagram && <a className="btn ghost" href={p.instagram} target="_blank" rel="noopener">Instagram</a>}
          </div>
        </div>
      </section>
    </div>
  );
}
