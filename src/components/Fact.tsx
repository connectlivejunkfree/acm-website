import { getFact, reviewMode, type FactKey } from "@/lib/content";

type Props = { k: FactKey; field?: "text" | "long" };

/** Renders a business claim from content/business-facts.json. Removed claims render nothing. */
export function Fact({ k, field = "text" }: Props) {
  const fact = getFact(k);
  if (fact.status === "removed") return null;
  const words = (field === "long" && fact.long) || fact.text;
  if (reviewMode && fact.status !== "confirmed") {
    return (
      <span className="fact-pending" data-fact={k} title="Awaiting client confirmation">
        {words}
      </span>
    );
  }
  return <span data-fact={k}>{words}</span>;
}

export function isShown(k: FactKey) {
  return getFact(k).status !== "removed";
}
