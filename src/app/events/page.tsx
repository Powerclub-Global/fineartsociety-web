import type { Metadata } from "next";
import Link from "next/link";
import { events } from "@/lib/content";

export const metadata: Metadata = {
  title: "Events",
  description: "Exhibitions, art fairs and members' evenings hosted by Fine Art Society, from Miami Art Basel to the Versace Mansion.",
};

export default function EventsPage() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head"><h1>Events</h1></div>
        <p className="lede" style={{ marginBottom: 56 }}>
          Exhibitions, fairs and private evenings where collectors meet the artists. To host a Fine Art Society
          experience or bring our artists to your event, <Link href="/inquire?type=event">get in touch</Link>.
        </p>
        <div style={{ display: "grid", gap: 64 }}>
          {events.map((e) => (
            <article key={e.title + e.date} className="split" style={{ alignItems: "start" }}>
              <div>
                <p className="ui muted" style={{ margin: 0 }}>{e.date}</p>
                <h2 style={{ margin: "6px 0 8px" }}>{e.title}</h2>
                <p className="ui muted">{e.location}</p>
              </div>
              <video className="video" src={e.videoUrl} controls preload="metadata" playsInline />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
