type Props = { from: number | null; to: number | null; placeholder?: string };

export const formatCad = (n: number) => `$${n.toLocaleString("en-CA")}`;

/** A price range from content/pricing.json. Blank numbers show a labelled placeholder. */
export function PriceRange({ from, to, placeholder = "Range to be confirmed by ACM" }: Props) {
  if (from == null) {
    return (
      <span className="price price--pending">
        <span className="price__value" aria-hidden="true">
          $ ––,––– to $ ––,–––
        </span>
        <span className="price__note">{placeholder}</span>
      </span>
    );
  }
  return <span className="price">{to ? `${formatCad(from)} – ${formatCad(to)}` : `From ${formatCad(from)}`}</span>;
}
