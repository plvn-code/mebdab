/** Slow, endless line of big serif words. */
export function Marquee({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const row = (
    <div className="marquee__row" aria-hidden>
      {items.map((t, i) => (
        <span key={i}>
          {t}
          <i>✦</i>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${dark ? "marquee--dark" : ""}`}>
      <p className="sr">{items.join(", ")}</p>
      <div className="marquee__track">
        {row}
        {row}
      </div>
    </div>
  );
}
