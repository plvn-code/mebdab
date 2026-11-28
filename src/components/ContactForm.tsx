"use client";

import { useState } from "react";
import { useLang } from "@/i18n/client";
import type { Pair } from "@/i18n/lang";
import { site } from "@/lib/site";

export const TOPICS: { id: string; label: Pair }[] = [
  { id: "kuchnia", label: ["Kuchnia", "Kitchen"] },
  { id: "szafa", label: ["Szafa / garderoba", "Wardrobe / walk-in"] },
  { id: "lazienka", label: ["Łazienka", "Bathroom"] },
  { id: "salon", label: ["Salon / RTV / witryna", "Living / media / display"] },
  { id: "wnetrze", label: ["Całe wnętrze", "Whole interior"] },
  { id: "fronty", label: ["Fronty lakierowane", "Lacquered fronts"] },
];

type State = "idle" | "sending" | "sent" | "mail" | "error";

export function ContactForm({ topic, compact = false, onDone }: { topic?: string; compact?: boolean; onDone?: () => void }) {
  const { lang, tr, pk } = useLang();
  const [picked, setPicked] = useState<string[]>(topic ? [topic] : []);
  const [state, setState] = useState<State>("idle");

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = {
      name: f.get("name"),
      phone: f.get("phone"),
      email: f.get("email"),
      place: f.get("place"),
      message: f.get("message"),
      topics: picked.map((id) => pk(TOPICS.find((t) => t.id === id)!.label)),
      lang,
      company: f.get("company"), // honeypot
    };
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = (await res.json()) as { ok: boolean; sent?: boolean; text?: string };
      if (!data.ok) throw new Error();
      if (data.sent) {
        setState("sent");
      } else {
        // No Telegram bot configured yet → hand the prepared message to the visitor's mail app.
        const subject = encodeURIComponent(tr("Zapytanie ze strony — ", "Website enquiry — ") + String(body.name || ""));
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(data.text || "")}`;
        setState("mail");
      }
    } catch {
      setState("error");
    }
  }

  if (state === "sent" || state === "mail")
    return (
      <div className="form-done">
        <p className="h3">{tr("Dziękujemy!", "Thank you!")}</p>
        <p>
          {state === "sent"
            ? tr("Wiadomość dotarła do nas. Oddzwonimy, aby ustalić termin pomiaru lub rozmowy.", "Your message has reached us. We'll call you back to arrange a visit or a chat.")
            : tr("Otworzyliśmy Twój program pocztowy z gotową wiadomością — wystarczy ją wysłać. Możesz też zadzwonić:", "We've opened your mail app with the message ready — just hit send. Or give us a call:")}
        </p>
        {state === "mail" && <a className="link-arrow" href={`tel:+48${site.showroom.phone.replace(/\D/g, "")}`}>{site.showroom.phone} →</a>}
        {onDone && (
          <button className="btn btn--ghost" onClick={onDone}>
            {tr("Zamknij", "Close")}
          </button>
        )}
      </div>
    );

  return (
    <form className={`form ${compact ? "form--compact" : ""}`} onSubmit={submit}>
      <fieldset className="chips">
        <legend>{tr("Czego dotyczy projekt?", "What is the project about?")}</legend>
        {TOPICS.map((t) => (
          <button type="button" key={t.id} className={`chip ${picked.includes(t.id) ? "on" : ""}`} aria-pressed={picked.includes(t.id)} onClick={() => toggle(t.id)}>
            {pk(t.label)}
          </button>
        ))}
      </fieldset>
      <div className="form__grid">
        <label className="field">
          <input name="name" required autoComplete="name" placeholder=" " maxLength={80} />
          <span>{tr("Imię i nazwisko", "Full name")}</span>
        </label>
        <label className="field">
          <input name="phone" required type="tel" autoComplete="tel" placeholder=" " maxLength={30} pattern="[0-9 +()\-]{7,}" />
          <span>{tr("Telefon", "Phone")}</span>
        </label>
        <label className="field">
          <input name="email" type="email" autoComplete="email" placeholder=" " maxLength={120} />
          <span>{tr("E-mail (opcjonalnie)", "E-mail (optional)")}</span>
        </label>
        <label className="field">
          <input name="place" placeholder=" " maxLength={80} />
          <span>{tr("Miejscowość / dzielnica", "Town / district")}</span>
        </label>
        <label className="field field--wide">
          <textarea name="message" rows={compact ? 3 : 4} placeholder=" " maxLength={2000} />
          <span>{tr("Kilka słów o wnętrzu, wymiarach, terminie", "A few words about the room, sizes, timing")}</span>
        </label>
        <input name="company" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      </div>
      <label className="consent">
        <input type="checkbox" required />
        <span>
          {tr(
            "Zgadzam się na kontakt w sprawie zapytania. Dane wykorzystamy wyłącznie do odpowiedzi.",
            "I agree to be contacted about this enquiry. We'll use the data only to reply.",
          )}
        </span>
      </label>
      <div className="form__end">
        <button className="btn" disabled={state === "sending"}>
          {state === "sending" ? tr("Wysyłanie…", "Sending…") : tr("Wyślij zapytanie", "Send enquiry")}
        </button>
        {state === "error" && <p className="form__err">{tr("Nie udało się wysłać. Zadzwoń: ", "Couldn't send. Call us: ") + site.showroom.phone}</p>}
      </div>
    </form>
  );
}
