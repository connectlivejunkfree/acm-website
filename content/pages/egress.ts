import type { Block } from "@/components/Blocks";

export const page = {
  title: "Basement Egress Windows in Oshawa and Durham Region",
  description:
    "Basement egress windows for Durham Region homes: foundation cutting, window wells, drainage and properly sealed windows, planned around Ontario Building Code requirements.",
  blocks: [
    {
      type: "hero",
      eyebrow: "Basement egress windows",
      title: "A brighter basement, and a safe way out.",
      intro:
        "We cut the foundation, install the window, build the well and handle drainage as one job, so a basement bedroom or second unit gets light, air and a code-sized exit.",
      image: "basement-window",
    },
    {
      type: "intro",
      title: "Why homeowners add egress windows",
      body: [
        "In Ontario, a bedroom generally needs a window large enough to escape through if there is a fire, unless the space is protected by sprinklers. That matters if you are finishing a basement, adding a bedroom, or creating a legal secondary unit.",
        "An egress window also changes how a basement feels: daylight, fresh air and a view outside make it a room people actually want to use.",
      ],
    },
    {
      type: "cards",
      tone: "paper",
      eyebrow: "Code basics",
      title: "What the Ontario Building Code asks for",
      intro: "A plain-language summary. Requirements can change and your municipality's building department has the final say, so we confirm the details for your home before work starts.",
      columns: 3,
      items: [
        { name: "Opening size", body: "The window must open to an unobstructed area of at least 0.35 m², with no dimension smaller than 380 mm." },
        { name: "Opens from inside", body: "It has to open from the inside without keys, tools or special knowledge." },
        { name: "Room in the well", body: "Where the window opens into a window well, there must be enough clear space in front of it to get out, generally at least 760 mm." },
      ],
    },
    {
      type: "steps",
      title: "How an egress installation works",
      steps: [
        { name: "Assess and plan", body: "We check the wall, the foundation type, the grade outside and what is inside, then confirm size, location and any permit requirements." },
        { name: "Excavate and cut", body: "We dig outside to the required depth, then cut the concrete opening cleanly with a diamond saw." },
        { name: "Frame and install", body: "The opening is framed, the window installed, and everything sealed and waterproofed against the foundation." },
        { name: "Well and drainage", body: "A window well is set and connected to drainage so water has somewhere to go, then the area is backfilled and tidied." },
      ],
    },
    { type: "tiers", title: "What egress projects typically cost" },
    {
      type: "priceTable",
      title: "Typical price per egress window",
      filter: ["egress"],
    },
    {
      type: "split",
      tone: "forest",
      eyebrow: "Why it matters who does it",
      title: "Cutting a foundation is not a window job alone",
      body: [
        "An egress window combines excavation, concrete cutting, framing, waterproofing and drainage. A shortcut in any one of them can mean water in the basement years later.",
        "{{fact:egressCode}}.",
      ],
      image: "acm-basement-window",
    },
    {
      type: "faq",
      items: [
        { q: "Do I need a permit for an egress window?", a: "Usually yes, because the foundation is being cut and the opening enlarged. Requirements vary by municipality. We confirm what applies to your address before work starts." },
        { q: "How long does it take?", a: "Most single egress windows are completed in one to two days of on-site work, weather permitting." },
        { q: "Will it let water in?", a: "Not when it is done properly. Waterproofing around the opening and a drained window well are what keep the basement dry." },
        { q: "Can you enlarge my existing basement window?", a: "Often, yes. Enlarging an existing opening is usually less work than cutting a new one." },
      ],
    },
    { type: "cta", title: "Planning a basement bedroom or second unit?", body: "Book a free consultation and we will look at the wall, the grade and the code requirements with you." },
  ] satisfies Block[],
};
