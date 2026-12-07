import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/content";

export default function Footer() {
  const social = [
    { label: "Instagram", href: SITE.social.instagram },
    { label: "Facebook", href: SITE.social.facebook },
    { label: "X", href: SITE.social.x },
  ].filter((s) => s.href);
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <Image src="/brand/fas-wordmark-white.png" alt="Fine Art Society" width={444} height={168} />
          <p>A gallery for fine art, luxury and crypto-era culture.</p>
        </div>
        <div>
          <h4>Visit</h4>
          <p>{SITE.address[0]}<br />{SITE.address[1]}<br />Monday to Friday, 9 AM to 5 PM</p>
        </div>
        <div>
          <h4>Gallery</h4>
          <ul>
            <li><Link href="/artists">Artists</Link></li>
            <li><Link href="/events">Events</Link></li>
            <li><a href={SITE.spatialUrl} target="_blank" rel="noopener">Virtual gallery</a></li>
            <li><Link href="/representation">For artists</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><Link href="/inquire">Make an inquiry</Link></li>
            {social.map((s) => (
              <li key={s.label}><a href={s.href!} target="_blank" rel="noopener">{s.label}</a></li>
            ))}
          </ul>
        </div>
        <p className="legal">Powerclub Global LLC © {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
