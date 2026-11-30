import type { Block } from "@/components/Blocks";

export const page = {
  title: "Entry, Patio and Storm Doors in Oshawa and Durham Region",
  description:
    "Steel and fibreglass entry doors, sidelites and transoms, sliding and French patio doors, and storm doors, supplied and installed across Durham Region.",
  blocks: [
    {
      type: "hero",
      eyebrow: "Doors",
      title: "A front door that makes the right first impression.",
      intro:
        "Entry systems, patio doors and storm doors, chosen to suit the house and installed so they close softly, lock smoothly and keep the weather out.",
      image: "entry-double-doors",
    },
    {
      type: "cards",
      title: "Doors we supply and install",
      columns: 3,
      items: [
        { name: "Entry doors", body: "Steel and fibreglass entry doors in panel, craftsman and contemporary styles, with decorative glass and hardware options.", image: "entry-door-closeup" },
        { name: "Patio doors", body: "Sliding and hinged French patio doors that open the kitchen or family room to the yard.", image: "acm-patio-doors" },
        { name: "Storm and interior doors", body: "Storm doors that protect the entry and add ventilation, plus pre-hung interior and sliding barn doors.", image: "home-shutters" },
      ],
    },
    {
      type: "compare",
      tone: "paper",
      title: "Steel or fibreglass?",
      intro: "Both make excellent entry doors. The choice comes down to look, exposure and budget.",
      head: ["", "Steel", "Fibreglass"],
      rows: [
        ["Look", "Smooth, painted finish", "Smooth or realistic wood-grain, stained or painted"],
        ["Strength and security", "Very strong and secure", "Strong, and resists dents"],
        ["Weather and sun", "Can dent; suits a covered porch or overhang", "Stable in heat and cold; suits sunny, exposed entries"],
        ["Maintenance", "Touch up scratches to prevent rust", "Very low maintenance"],
        ["Cost", "Lower", "Higher"],
      ],
    },
    {
      type: "split",
      eyebrow: "Design your entry",
      title: "Sidelites, transoms and the details that finish it",
      image: "entry-door-closeup",
      reverse: true,
      body: ["An entry system is more than the slab. The frame, glass and hardware decide how the door looks from the street and how it feels every day."],
      bullets: [
        "Single or double doors, with one or two sidelites and an optional transom",
        "Decorative, frosted or privacy glass, and glass that opens for ventilation",
        "Multi-point locks, smart locks, handle sets and finishes",
        "Colours inside and out, including stains on fibreglass",
        "New sill, weatherstripping and properly sealed exterior trim",
      ],
    },
    { type: "tiers", title: "What door projects typically cost" },
    {
      type: "priceTable",
      title: "Typical price per door",
      intro: "Ranges per door, installed, for common configurations.",
      filter: ["door"],
    },
    {
      type: "faq",
      tone: "paper",
      items: [
        { q: "How long does an entry door replacement take?", a: "Usually one day. The old door comes out in the morning and the home is secure again by the end of the day." },
        { q: "Can you keep my existing frame?", a: "Sometimes. In most cases we recommend a complete pre-hung system, because a new frame and sill seal far better than a new slab in an old frame." },
        { q: "How long do custom doors take to arrive?", a: "Lead times vary by manufacturer and options. We give you a realistic delivery estimate with the quote." },
        { q: "Do you install patio doors in winter?", a: "Yes. We protect the opening and the room while we work and finish as quickly as conditions allow." },
      ],
    },
    { type: "brands" },
    { type: "cta", title: "Picture a new front door on your home", body: "Visit the showroom by appointment or book a free in-home consultation." },
  ] satisfies Block[],
};
