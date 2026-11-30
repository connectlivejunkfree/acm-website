import { Fact } from "./Fact";
import type { FactKey } from "@/lib/content";

/**
 * Renders text that may contain claim tokens: {{fact:key}} or {{fact:key.long}}.
 * Claims therefore always come from content/business-facts.json.
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\{\{fact:[a-zA-Z]+(?:\.long)?\}\})/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\{\{fact:([a-zA-Z]+)(\.long)?\}\}$/);
        if (!m) return part;
        return <Fact key={i} k={m[1] as FactKey} field={m[2] ? "long" : "text"} />;
      })}
    </>
  );
}
