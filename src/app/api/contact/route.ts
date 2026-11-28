import { NextResponse } from "next/server";
import { clip, notifyManagers, tgConfigured } from "@/lib/telegram";

/**
 * Contact / measuring request.
 * With TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID → message to the company chat ({ sent: true }).
 * Without them → returns the prepared text and the browser opens a mailto: to mebdab@mebdab.pl.
 */
const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b || b.company) return NextResponse.json({ ok: true, sent: true }); // honeypot → pretend success
  const name = clip(b.name, 80).trim();
  const phone = clip(b.phone, 30).trim();
  if (!name || !/[0-9]{3}/.test(phone)) return NextResponse.json({ ok: false, error: "fields" }, { status: 400 });
  const topics = Array.isArray(b.topics) ? b.topics.slice(0, 6).map((t) => clip(t, 40)).join(", ") : "";
  const lines = [
    "Zapytanie ze strony MEB DĄB",
    `Imię: ${name}`,
    `Telefon: ${phone}`,
    b.email ? `E-mail: ${clip(b.email, 120)}` : "",
    b.place ? `Miejsce: ${clip(b.place, 80)}` : "",
    topics ? `Temat: ${topics}` : "",
    b.message ? `\n${clip(b.message, 2000)}` : "",
    `\nJęzyk strony: ${b.lang === "en" ? "EN" : "PL"}`,
  ].filter(Boolean);
  const text = lines.join("\n");

  if (!tgConfigured()) return NextResponse.json({ ok: true, sent: false, text });
  try {
    await notifyManagers(text);
    return NextResponse.json({ ok: true, sent: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: true, sent: false, text });
  }
}
