import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap narrow">
        <h1>Not found</h1>
        <p className="lede" style={{ marginTop: 20 }}>This page isn&apos;t in the gallery.</p>
        <div className="actions"><Link className="btn" href="/artists">View the artists</Link></div>
      </div>
    </section>
  );
}
