import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "Fine Art Society is a gallery for fine art, luxury and crypto-era culture, showing work in person and in a virtual gallery.",
};

export default function AboutPage() {
  return (
    <>
      <section className="section">
        <div className="wrap split">
          <h1>About</h1>
          <div className="narrow">
            <p className="lede">
              Fine Art Society is a gallery for fine art, luxury and crypto-era culture, and for the art that
              comes next, made in the age of AI and the post-web.
            </p>
            <p>
              We show work in person and online. Our exhibitions and events bring collectors face to face with
              the artists, and our virtual gallery on Spatial keeps the collection open to anyone, anywhere.
            </p>
            <p>
              The artists we represent work in painting, sculpture, mixed media and digital forms, and our roster
              extends to DJs and performers. Representation is non-exclusive: we place work with collectors, book
              artists for events and build their audience, while they keep control of their careers.
            </p>
            <div className="actions">
              <Link className="btn" href="/artists">View the artists</Link>
              <a className="btn ghost" href={SITE.spatialUrl} target="_blank" rel="noopener">Enter the virtual gallery</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div style={{ maxWidth: 320 }}>
            <Image src="/founder.jpg" alt="Jessy Artman" width={400} height={400} style={{ width: "100%", height: "auto" }} />
          </div>
          <div className="narrow">
            <h2>Founder</h2>
            <p className="ui muted" style={{ margin: "6px 0 20px" }}>Jessy Artman, owner and curator</p>
            <p>
              Jessy Artman founded Fine Art Society to bring physical fine art and blockchain technology together.
              He has hosted exhibitions at venues including the Versace Mansion and the Harvard Club, curating
              collections for collectors who want art and ownership on the terms of the new economy.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
