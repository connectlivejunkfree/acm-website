type Props = { from: number | null; to: number | null; placeholder: string };

const cad = (n: number) => `$${n.toLocaleString("en-CA")}`;

/** A price range from content/pricing.json. Until ACM confirms numbers it shows a labelled placeholder. */
export function PriceRange({ from, to, placeholder }: Props) {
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
  return <span className="price">{to ? `${cad(from)} to ${cad(to)}` : `From ${cad(from)}`}</span>;
}
