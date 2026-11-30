import type { Block } from "@/components/Blocks";

export const page = {
  title: "Window and Door Prices in Durham Region",
  description:
    "What replacement windows, entry doors, patio doors and egress windows typically cost in Ontario, what drives the price, and how to plan your project budget.",
  blocks: [
    {
      type: "hero",
      eyebrow: "Pricing guide",
      title: "What windows and doors really cost, before anyone visits.",
      intro:
        "Straight answers on typical prices for Durham Region homes, what pushes a quote up or down, and how to plan a project that fits your budget.",
      image: "home-brick-colonial",
      cta: "Get your exact price",
    },
    { type: "tiers", title: "Typical project budgets", intro: "Most projects fall into one of four sizes. These ranges help you plan before we measure." },
    {
      type: "priceTable",
      title: "Typical prices by product",
      intro: "Per window or per door, installed. Size, product line and installation method move a price within the range.",
    },
    {
      type: "cards",
      tone: "paper",
      title: "What moves the price",
      columns: 3,
      items: [
        { name: "Number and size of openings", body: "Larger and custom-shaped openings cost more, and whole-house projects usually cost less per opening." },
        { name: "Product line and material", body: "Vinyl, fibreglass and wood-clad lines differ in price, as do interior and exterior colours." },
        { name: "Installation method", body: "Full stud-to-stud installation costs more than a retrofit insert, and lasts longer." },
        { name: "Glass and hardware", body: "Triple glazing, decorative glass, grilles and premium hardware add to the cost." },
        { name: "Trim and finishing", body: "Interior casing, exterior capping and any repairs found when the old unit comes out." },
        { name: "Site conditions", body: "For egress: foundation type, depth, excavation and drainage. For doors: structural changes to the opening." },
      ],
    },
    {
      type: "split",
      title: "How to get the most from your budget",
      image: "acm-living-room-windows",
      body: ["A few decisions make a bigger difference than chasing the lowest per-window price."],
      bullets: [
        "Prioritise: replace the worst windows and the front of the house first, and plan the rest in phases.",
        "Spend on installation: a mid-range window installed properly outperforms a premium window installed badly.",
        "Compare like with like: check that quotes include the same product line, glass, installation method, trim and disposal.",
        "Ask about rebates: government and utility programs change often, so check what is available when you plan.",
      ],
    },
    { type: "slot", title: "Financing slot", body: "Shown only if ACM offers a financing program. Several large competitors promote financing; this stays hidden until ACM confirms one." },
    {
      type: "faq",
      tone: "paper",
      items: [
        { q: "Are these ACM's prices?", a: "No. They are representative Ontario market ranges from published 2026 cost guides, shown so you can plan. Your ACM quote is written for your home after we measure." },
        { q: "Do prices include HST?", a: "No. The ranges are before HST." },
        { q: "Is the consultation really free?", a: "Yes. {{fact:freeEstimate}}, with no obligation." },
        { q: "Why do quotes for the same windows vary so much?", a: "Usually because of differences in product line, glass, installation method and what is included, such as trim, capping and disposal. Ask each company to itemise the quote." },
      ],
    },
    { type: "cta", title: "Get a price for your home", body: "We measure, explain the options and give you a clear, itemised quote." },
  ] satisfies Block[],
};
