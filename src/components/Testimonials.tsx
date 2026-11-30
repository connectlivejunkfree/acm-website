import { reviews } from "@/lib/content";

type Props = { full?: boolean; limit?: number };

/** ACM's own published testimonials (content/reviews.json). Short excerpts by default, full text on /testimonials. */
export function Testimonials({ full = false, limit }: Props) {
  const items = limit ? reviews.items.slice(0, limit) : reviews.items;
  return (
    <ul className={full ? "quotes quotes--full" : "quotes"}>
      {items.map((r) => (
        <li key={r.name} className="quote">
          <span className="quote__mark" aria-hidden="true">
            &ldquo;
          </span>
          <blockquote>
            {full ? r.full.map((p, i) => <p key={i}>{p}</p>) : <p>{r.quote}</p>}
          </blockquote>
          <p className="quote__who">
            {r.name}
            {r.place && `, ${r.place}`}
            {r.date && <span className="quote__date"> &middot; {r.date}</span>}
          </p>
        </li>
      ))}
    </ul>
  );
}
