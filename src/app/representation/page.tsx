import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Representation",
  description: "Non-exclusive representation for artists, DJs and performers: gallery placement, collectors, events, bookings and brand management.",
};

export default function RepresentationPage() {
  return (
    <>
      <section className="section">
        <div className="wrap split">
          <h1>Representation</h1>
          <div className="narrow">
            <p className="lede">
              Fine Art Society represents artists and performers on a non-exclusive basis. You keep your
              own deals and your own name. We add a gallery, collectors, events and a team that handles bookings.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="offer">
            <div>
              <h3>Gallery</h3>
              <p>
                Your work in the gallery and the virtual gallery, introduced to our collectors and shown at
                our exhibitions and events. We earn a commission when a piece sells.
              </p>
            </div>
            <div>
              <h3>Bookings</h3>
              <p>
                For DJs and performers: we pitch you to venues, brands and events, and handle the inquiry,
                the contract and the payment. We earn a commission on each booking.
              </p>
            </div>
            <div>
              <h3>Full management</h3>
              <p>
                We run your brand: website, press kit, social channels, press and media, bookings and sales.
                Scoped with each artist, by application.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>How to apply</h2>
          <div className="narrow">
            <p>
              Send us a short introduction with links to your work: your website or portfolio, Instagram,
              and for musicians a mix or recent set. We review every submission and reply to those we can take on.
            </p>
            <div className="actions"><Link className="btn" href="/inquire?type=representation">Apply for representation</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
