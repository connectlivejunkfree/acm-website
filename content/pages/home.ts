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
    primary: "Book a free estimate",
    photo: "Hero photo needed: a finished ACM install on a Durham home, exterior, daylight",
  },
  proof: ["since", "northStar", "bbb", "wsib", "family"],
  services: {
    title: "What we install",
    intro: "Tell us about the opening and we will recommend the right product for your home and budget.",
    items: [
      {
        name: "Replacement windows",
        body: "Casement, awning, double hung, slider, bay, bow and picture windows, made to measure.",
        href: "/windows",
        photo: "Photo needed: bay or casement window install",
      },
      {
        name: "Entry doors",
        body: "Steel and fibreglass entry doors in a range of styles, colours and glass options.",
        href: "/doors",
        photo: "Photo needed: front entry door install",
      },
      {
        name: "Patio and storm doors",
        body: "Sliding patio doors, storm doors and interior doors, supplied and fitted.",
        href: "/doors",
        photo: "Photo needed: patio door from inside",
      },
      {
        name: "Basement egress windows",
        body: "A brighter, safer basement: the foundation opening, window well and drainage planned as one job.",
        href: "/egress",
        photo: "Photo needed: finished egress window and well",
      },
    ],
  },
  why: {
    eyebrow: "Why homeowners choose us",
    title: "One family, accountable from the first measurement to the last bead of caulking.",
    points: ["noCommission", "ownerOversees", "studToStud", "serviceWhatWeSell"],
    photo: "Photo needed: owner or installer on site",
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
  projects: {
    title: "Recent work around Durham",
    intro: "Real ACM installations, labelled by town. Photos are being collected from the client.",
    items: [
      "Project photo needed: Oshawa",
      "Project photo needed: Whitby",
      "Project photo needed: Courtice",
      "Project photo needed: Bowmanville",
      "Project photo needed: entry door, close-up",
      "Project photo needed: egress window",
    ],
  },
  reviews: { title: "What clients say" },
  area: {
    title: "Serving Oshawa and Durham Region",
    body: "Visit the showroom to see windows and doors in person, or book a free estimate at your home.",
  },
  estimate: {
    title: "Book a free estimate",
    body: "Tell us a little about the project and we will call you back to arrange a visit. This is a request, not a confirmed appointment.",
  },
};
