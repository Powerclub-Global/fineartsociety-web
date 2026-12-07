"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE } from "@/lib/content";

export default function Header({ showMusic }: { showMusic: boolean }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const items = [
    { href: "/artists", label: "Artists" },
    ...(showMusic ? [{ href: "/music", label: "Music" }] : []),
    { href: "/events", label: "Events" },
    { href: "/representation", label: "Representation" },
    { href: "/about", label: "About" },
    { href: "/inquire", label: "Inquire" },
  ];
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo" aria-label="Fine Art Society, home" onClick={() => setOpen(false)}>
          <Image src="/brand/fas-wordmark-ink.png" alt="Fine Art Society" width={444} height={168} priority />
        </Link>
        <button className="menu-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={`nav${open ? " open" : ""}`} aria-label="Main">
          {items.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              aria-current={path === i.href || path.startsWith(i.href + "/") ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {i.label}
            </Link>
          ))}
          <a href={SITE.spatialUrl} target="_blank" rel="noopener">Virtual gallery</a>
        </nav>
      </div>
    </header>
  );
}
