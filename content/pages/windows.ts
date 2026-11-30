import type { Block } from "@/components/Blocks";

export const page = {
  title: "Replacement Windows in Oshawa and Durham Region",
  description:
    "Made-to-measure replacement windows for Durham Region homes: casement, awning, hung, slider, bay, bow and picture windows, installed by a family-run local company.",
  blocks: [
    {
      type: "hero",
      eyebrow: "Replacement windows",
      title: "Quieter rooms, more light, and windows that simply work.",
      intro:
        "Made-to-measure replacement windows for homes across Oshawa, Whitby, Courtice, Bowmanville and Clarington, chosen with you and installed by our own family-run team.",
      image: "acm-bright-room-windows",
    },
    {
      type: "intro",
      title: "When it is time to replace",
      body: [
        "Most homeowners call us for one of a few reasons: fog between the panes, drafts you can feel on a winter evening, sashes that stick or will not lock, rot or soft spots around the frame, or simply windows that date the house.",
        "Replacing windows is a long-term decision. We start by understanding how you use each room and how long you plan to stay, then recommend a product and an installation method that fit the house and the budget.",
      ],
    },
    {
      type: "cards",
      eyebrow: "Window styles",
      title: "Every style, made to fit your openings",
      columns: 4,
      tone: "paper",
      items: [
        { name: "Casement", body: "Hinged at the side and opened with a crank. Seals tightly when closed and opens fully for airflow." },
        { name: "Awning", body: "Hinged at the top, so it can stay open in light rain. Often paired above or below a fixed window." },
        { name: "Double and single hung", body: "The classic look for traditional homes. Sashes slide up and down, and many tilt in for easy cleaning." },
        { name: "Slider", body: "Sashes glide side to side. A practical choice for wide openings, basements and bedrooms." },
        { name: "Bay and bow", body: "Project out from the wall to add light, space and a window seat. A centrepiece for the front of the house." },
        { name: "Picture", body: "A large fixed pane that frames the view and lets in the most light. No moving parts." },
        { name: "Custom shapes", body: "Arches, circles, trapezoids and transoms, made to match the architecture." },
        { name: "Basement and egress", body: "Hoppers and sliders for basements, and code-sized egress windows for bedrooms below grade.", href: "/egress" },
      ],
    },
    {
      type: "split",
      eyebrow: "Choosing glass and features",
      title: "What actually makes a window comfortable",
      image: "acm-window-profile",
      body: [
        "The frame is only part of the story. Comfort in a Durham winter comes mostly from the glass package and from how carefully the window is installed and sealed.",
      ],
      bullets: [
        "Double or triple glazing: triple-pane units are quieter and warmer at the glass, at a higher cost.",
        "Low-E coatings and gas fills: reduce heat loss in winter and heat gain in summer.",
        "Warm-edge spacers: keep the edge of the glass warmer and help reduce condensation.",
        "Colours and finishes: white, almond and a range of exterior colours, with interior options to match trim.",
        "Grilles and hardware: simulated divided lites, internal grilles and hardware finishes to suit the style of the home.",
      ],
    },
    {
      type: "compare",
      title: "Two ways to install a replacement window",
      intro: "The installation method affects how the window looks, how well it seals and how long it lasts. We explain which suits each opening before you decide.",
      head: ["", "Retrofit (insert)", "Full stud-to-stud"],
      rows: [
        ["What happens", "The new window fits inside the existing frame", "The old window and frame come out down to the wall studs"],
        ["Suits", "Sound frames, tight budgets, quick jobs", "Rot, drafts, water damage, or when you want the most glass"],
        ["Insulation and sealing", "Limited to the gap around the insert", "Opening is re-insulated and sealed from the studs out"],
        ["Glass area", "Slightly smaller than the original", "Keeps or restores the full opening"],
        ["Cost", "Lower", "Higher, with a longer service life"],
      ],
      note: "{{fact:studToStud.long}}",
    },
    { type: "tiers", title: "What window projects typically cost" },
    {
      type: "priceTable",
      title: "Typical price per window",
      intro: "Ranges per window, installed, for common styles. Your quote depends on size, product line and installation method.",
      filter: ["window"],
    },
    {
      type: "faq",
      tone: "paper",
      items: [
        { q: "How long does it take to replace the windows in a house?", a: "Most single windows take a few hours. A whole house is usually a few days, depending on the number of openings and the installation method. We confirm the schedule when you approve the quote." },
        { q: "Can you install windows in winter?", a: "Yes, with care. Windows are replaced one opening at a time, so the house is never left open for long. Many homeowners prefer spring to late fall, so book early for those months." },
        { q: "Should I replace all my windows at once?", a: "Not necessarily. Many clients start with the worst windows or the front of the house and do the rest later. We can plan the work in phases so everything matches." },
        { q: "Vinyl, fibreglass or wood?", a: "Vinyl is low-maintenance and good value. Fibreglass is stronger and more stable in temperature swings. Wood-clad offers a warm interior look at a premium. We explain the trade-offs at the consultation." },
        { q: "Do new windows include trim and clean-up?", a: "{{fact:quoteIncludes}}" },
      ],
    },
    { type: "brands" },
    { type: "cta", title: "See what new windows would look like in your home", body: "Book a free consultation and we will measure, talk through options and give you a clear quote." },
  ] satisfies Block[],
};
