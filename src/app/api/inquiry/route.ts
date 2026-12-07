import { NextResponse } from "next/server";

export const runtime = "nodejs";

const LIMIT = 5; // per IP per 10 minutes, per server instance
const hits = new Map<string, number[]>();

const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (recent.length >= LIMIT) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Bad request" }, { status: 400 }); }

  // Honeypot: bots fill every field. Pretend success.
  if (clean(body.company)) return NextResponse.json({ ok: true });

  const f = {
    type: clean(body.type, 40) || "general",
    about: clean(body.about, 200),
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 40),
    when: clean(body.when, 200),
    link: clean(body.link, 400),
    message: clean(body.message, 2000),
  };
  if (!f.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email) || !f.message)
    return NextResponse.json({ error: "Name, a valid email and a message are required" }, { status: 400 });

  const head = [
    `FAS inquiry: ${f.type}`,
    f.about && `Re: ${f.about}`,
    `From: ${f.name} <${f.email}>${f.phone ? ` ${f.phone}` : ""}`,
    f.when && `When/where: ${f.when}`,
    f.link && `Link: ${f.link}`,
  ].filter(Boolean);
  const text = [...head, "", f.message].join("\n");

  const results = await Promise.allSettled([sendSms(text.slice(0, 1500)), forward(f)]);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value === true);
  if (!delivered) {
    console.error("Inquiry not delivered", results);
    return NextResponse.json({ error: "Could not deliver" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

async function sendSms(body: string): Promise<boolean> {
  const { SIGNALWIRE_PROJECT_ID: pid, SIGNALWIRE_API_TOKEN: tok, SIGNALWIRE_SPACE_URL: space,
    SIGNALWIRE_FROM_NUMBER: from, SIGNALWIRE_TO_NUMBER: to } = process.env;
  if (!pid || !tok || !space || !from || !to) return false;
  const r = await fetch(`https://${space}/api/laml/2010-04-01/Accounts/${pid}/Messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: "Basic " + Buffer.from(`${pid}:${tok}`).toString("base64"),
    },
    body: new URLSearchParams({ From: from, To: to, Body: body }),
  });
  if (!r.ok) console.error("SignalWire", r.status, await r.text());
  return r.ok;
}

async function forward(f: Record<string, string>): Promise<boolean> {
  const url = process.env.INQUIRY_WEBHOOK_URL;
  if (!url) return false;
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ source: "fineartsociety.xyz", ...f }) });
  return r.ok;
}
