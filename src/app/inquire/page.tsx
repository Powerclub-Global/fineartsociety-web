import type { Metadata } from "next";
import InquiryForm from "@/components/InquiryForm";
import { getArtist, getPerformer, getWork } from "@/lib/content";

export const metadata: Metadata = {
  title: "Inquire",
  description: "Ask about a work, book an artist or DJ, host an event, or apply for representation with Fine Art Society.",
};

type SP = { searchParams: Promise<Record<string, string | undefined>> };

const TYPES = ["purchase", "artist", "booking", "event", "representation", "general"] as const;

export default async function InquirePage({ searchParams }: SP) {
  const sp = await searchParams;
  const type = (TYPES as readonly string[]).includes(sp.type ?? "") ? sp.type! : "general";
  const artist = sp.artist ? getArtist(sp.artist) : undefined;
  const work = sp.artist && sp.work ? getWork(sp.artist, sp.work) : undefined;
  const performer = sp.performer ? getPerformer(sp.performer) : undefined;
  const about =
    work && artist ? `${work.title} by ${artist.name}` :
    artist ? artist.name :
    performer ? performer.name : "";
  return (
    <section className="section">
      <div className="wrap split">
        <div>
          <h1>Inquire</h1>
          <p className="lede" style={{ marginTop: 20 }}>
            Ask about a work, book an artist or DJ, bring Fine Art Society to your event, or apply for representation.
          </p>
        </div>
        <InquiryForm initialType={type} about={about} />
      </div>
    </section>
  );
}
