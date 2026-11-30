import facts from "../../content/business-facts.json";
import site from "../../content/site.json";
import navigation from "../../content/navigation.json";
import reviews from "../../content/reviews.json";
import pricing from "../../content/pricing.json";

export type FactStatus = "confirmed" | "published" | "pending" | "removed";
export type FactKey = Exclude<keyof typeof facts, "_note">;

type Fact = { text: string; long?: string; status: FactStatus; source: string };

export function getFact(key: FactKey): Fact {
  const fact = facts[key] as Fact | undefined;
  if (!fact) throw new Error(`Unknown fact "${key}" in content/business-facts.json`);
  return fact;
}

/** Preview builds show pending claims with a marker; production hides nothing but the 'removed' ones. */
export const reviewMode = process.env.NEXT_PUBLIC_REVIEW_MODE !== "false";

export { site, navigation, reviews, pricing };
