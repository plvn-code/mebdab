"use client";

/** Opens the global «Umów pomiar / wycena» drawer (QuoteDrawer listens for this event). */
export const openQuote = (topic?: string) => window.dispatchEvent(new CustomEvent("md:quote", { detail: topic }));

export function QuoteButton({ children, topic, className = "btn" }: { children: React.ReactNode; topic?: string; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => openQuote(topic)}>
      {children}
    </button>
  );
}
