"use client";

import { useState } from "react";

const OPTIONS: [string, string][] = [
  ["purchase", "Buying a work"],
  ["artist", "An artist's work"],
  ["booking", "Booking a DJ or performer"],
  ["event", "Hosting an event or experience"],
  ["representation", "Representation for my work"],
  ["general", "Something else"],
];

export default function InquiryForm({ initialType, about }: { initialType: string; about: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [type, setType] = useState(initialType);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const r = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setState(r.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "sent")
    return <p className="notice">Thank you. Your inquiry is with the gallery and we will reply by email or phone.</p>;

  return (
    <form className="form" onSubmit={submit}>
      <label>
        What is this about?
        <select name="type" value={type} onChange={(e) => setType(e.target.value)}>
          {OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
      {about && (
        <label>
          Regarding
          <input name="about" defaultValue={about} readOnly />
        </label>
      )}
      <div className="row">
        <label>Name<input name="name" required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <div className="row">
        <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
        {type === "booking" || type === "event"
          ? <label>Event date and city<input name="when" placeholder="e.g. 14 March, Miami" /></label>
          : type === "representation"
            ? <label>Portfolio, mix or Instagram link<input name="link" type="url" placeholder="https://" /></label>
            : <span />}
      </div>
      <label>Message<textarea name="message" required /></label>
      <label className="hp" aria-hidden="true">Leave this empty<input name="company" tabIndex={-1} autoComplete="off" /></label>
      <div>
        <button className="btn" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send inquiry"}
        </button>
      </div>
      {state === "error" && <p className="notice">Your message didn&apos;t send. Please try again in a moment.</p>}
    </form>
  );
}
