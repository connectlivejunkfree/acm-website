// Homepage text. Plain wording lives here; any business claim is referenced
// by its key in content/business-facts.json (fact: "...") so it can be
// confirmed, changed or removed in one place.

export const home = {
  meta: {
    title: "Window and Door Replacement in Oshawa and Durham Region",
    description:
      "Family-run window and door installer serving Oshawa, Whitby, Courtice, Bowmanville and Clarington. Replacement windows, entry and patio doors, and basement egress windows. Book a free estimate.",
  },
  hero: {
    eyebrow: { fact: "since", field: "long" },
    title: "Windows and doors, installed properly by the family that stands behind them.",
    body: "Replacement windows, entry and patio doors, and basement egress windows for homes across Oshawa and Durham Region.",
    primary: "Book a free consultation",
    photo: "acm-hero-modern-home",
  },
  proof: ["since", "northStar", "wsib", "family"],
  services: {
    title: "What we install",
    intro: "Tell us about the opening and we will recommend the right product for your home and budget.",
    items: [
      {
        name: "Replacement windows",
        body: "Casement, awning, double hung, slider, bay, bow and picture windows, made to measure.",
        href: "/windows",
        photo: "acm-bright-room-windows",
      },
      {
        name: "Entry doors",
        body: "Steel and fibreglass entry doors in a range of styles, colours and glass options.",
        href: "/doors",
        photo: "entry-door-closeup",
      },
      {
        name: "Patio and storm doors",
        body: "Sliding patio doors, storm doors and interior doors, supplied and fitted.",
        href: "/doors",
        photo: "acm-patio-doors",
      },
      {
        name: "Basement egress windows",
        body: "A brighter, safer basement: the foundation opening, window well and drainage planned as one job.",
        href: "/egress",
        photo: "acm-basement-window",
      },
    ],
  },
  why: {
    eyebrow: "Why homeowners choose us",
    title: "One family, accountable from the first measurement to the last bead of caulking.",
    points: ["noCommission", "ownerOversees", "studToStud", "warranty"],
    photo: "install-window",
  },
  lines: {
    eyebrow: "Product lines",
    title: "Made-to-measure products from manufacturers we know well.",
    intro: "We help you choose the right line for the house, the budget and how long you plan to stay.",
    items: [
      {
        name: "Vinyl windows and patio doors",
        body: "Casement, awning, hung, slider, bay, bow and custom shapes in a range of colours and glass packages.",
        brand: "North Star",
        photo: "acm-bay-window-seat",
      },
      {
        name: "Steel and fibreglass entry doors",
        body: "Entry systems with sidelites, transoms, decorative glass and hardware to suit the house.",
        brand: "Dorplex",
        photo: "entry-double-doors",
      },
      {
        name: "Storm doors and shutters",
        body: "Storm doors, plus interior and exterior shutters to finish the look.",
        brand: "Everlast, Eclipse",
        photo: "home-shutters",
      },
    ],
  },
  process: {
    title: "How it works",
    steps: [
      { name: "Free estimate", body: "We visit, look at the openings, talk through options and give you a quote." },
      { name: "Measure and order", body: "We take exact measurements and order your windows or doors to size." },
      { name: "Installation", body: "Our team removes the old units, installs the new ones, seals, trims and cleans up." },
      { name: "Aftercare", body: "If something needs adjusting later, you know exactly who to call." },
    ],
  },
  investment: {
    eyebrow: "Investment",
    title: "What a project typically costs",
    intro:
      "Every home is different, so every quote is written for your openings. These ranges help you plan before we visit.",
    rangeLabel: "Typical range",
    placeholder: "Range to be confirmed by ACM",
    basisNote: "Per project, installed, before HST. Your quote depends on:",
    cta: "Get your exact price",
    guideLink: "Read the full pricing guide",
  },
  projects: {
    title: "Homes like yours, across Durham",
    intro: "From a single front door to every window in the house.",
    items: ["acm-living-room-windows", "home-brick-colonial", "acm-bay-window-seat", "entry-double-doors", "home-shutters", "acm-patio-doors"],
  },
  reviews: { title: "What clients say" },
  area: {
    title: "Serving Oshawa and Durham Region",
    body: "Visit the showroom to see windows and doors in person, or book a free estimate at your home.",
  },
  estimate: {
    eyebrow: "Free consultation",
    title: "Start with a conversation, not a sales pitch",
    body: "Tell us a little about the project and we will call you back to arrange a visit. This is a request, not a confirmed appointment.",
    expect: [
      { name: "We call you back", body: "To understand the project and set a time that suits you." },
      { name: "We visit and measure", body: "At your home, or at the showroom by appointment if you want to see products first." },
      { name: "You get a quote to compare", body: "We walk you through the product, installation method and options for each opening." },
    ],
  },
};
