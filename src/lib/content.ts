import artistsData from "@content/artists.json";
import musicData from "@content/music.json";
import eventsData from "@content/events.json";

export type Work = {
  slug: string;
  legacySlug?: string | null;
  title: string;
  collection: string;
  image: string;
  width: number;
  height: number;
  year?: string;
  medium?: string;
  dimensions?: string;
  edition?: string;
  description?: string;
};

export type Artist = {
  slug: string;
  name: string;
  legacyName: string;
  discipline: string;
  featured: boolean;
  portrait: string;
  bio: string;
  biography: string | null;
  works: Work[];
};

export type Performer = {
  slug: string;
  name: string;
  discipline: string;
  tier: "managed" | "booked";
  city: string;
  published: boolean;
  bio: string | null;
  portrait: string | null;
  instagram: string | null;
  mix: string | null;
  genres: string[];
};

export type PastEvent = { title: string; date: string; location: string; videoUrl: string };

export const SITE = {
  name: "Fine Art Society",
  url: "https://www.fineartsociety.xyz",
  description:
    "Fine Art Society is a gallery for fine art, luxury and crypto-era culture. We represent painters, sculptors and performers and place their work with collectors.",
  spatialUrl: "https://www.spatial.io/s/FINE-ART-SOCIETY-673968c70934a7f92fede60b",
  address: ["223 West Grand Ave", "Ponca City, OK 74601"],
  // Fill in once the accounts exist (dashboard tasks assigned to Bodhi).
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    x: null as string | null,
  },
};

/** Drafts (e.g. performers not yet published) show on preview deployments and locally, never in production. */
export const showDrafts = process.env.VERCEL_ENV !== "production";

export const artists: Artist[] = (artistsData as { artists: Artist[] }).artists;
export const events: PastEvent[] = (eventsData as { events: PastEvent[] }).events;
const performersAll: Performer[] = (musicData as { performers: Performer[] }).performers;
export const performers = performersAll.filter((p) => p.published || showDrafts);

export const getArtist = (slug: string) => artists.find((a) => a.slug === slug);
export const getWork = (artistSlug: string, workSlug: string) =>
  getArtist(artistSlug)?.works.find((w) => w.slug === workSlug);
export const getPerformer = (slug: string) => performers.find((p) => p.slug === slug);

export const findByLegacyName = (name: string) =>
  artists.find((a) => a.legacyName.toLowerCase() === name.toLowerCase());
export const findByLegacyWork = (tag: string) => {
  for (const a of artists) {
    const w = a.works.find((x) => x.legacySlug === tag || x.slug === tag);
    if (w) return { artist: a, work: w };
  }
  return undefined;
};

/** Works chosen for the home page: first work from each featured artist. */
export const selectedWorks = () =>
  artists
    .filter((a) => a.featured && a.works.length)
    .map((a) => ({ artist: a, work: a.works[0] }));
