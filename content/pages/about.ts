import type { Block } from "@/components/Blocks";

export const page = {
  title: "About ACM PRO Windows & Doors",
  description:
    "A family-run window and door company serving Oshawa and Durham Region homeowners, with an appointment-only showroom in Oshawa.",
  blocks: [
    {
      type: "hero",
      eyebrow: "About us",
      title: "A family business, accountable for every installation.",
      intro: "{{fact:since.long}}. We are a small, family-run company, and that shapes how we work.",
      image: "home-blue-two-storey",
    },
    {
      type: "split",
      title: "Our story",
      image: "install-frame",
      body: [
        "The idea is simple: do the installation properly and stand behind it.",
        "{{fact:family}}. {{fact:ownerOversees}}, from the first measurement to the final walk-through.",
      ],
    },
    {
      type: "slot",
      title: "Owner and team slot",
      body: "Photo and short introduction of Aaron and the installation team, plus the real company history (founding year, how it started). To be supplied by Aaron.",
    },
    {
      type: "facts",
      title: "Credentials",
      facts: ["since", "northStar", "bbb", "wsib", "family", "chamberAward"],
    },
    {
      type: "cards",
      tone: "paper",
      title: "What you can expect from us",
      columns: 3,
      items: [
        { name: "Straight advice", body: "{{fact:noCommission.long}} We recommend what suits the house, not what pays the highest commission." },
        { name: "Careful installation", body: "We protect your home, install to the studs where it makes sense, and clean up properly." },
        { name: "Someone to call", body: "{{fact:serviceWhatWeSell}}. If something needs adjusting, you know exactly who to call." },
      ],
    },
    { type: "brands" },
    { type: "reviews", title: "In our clients' words" },
    { type: "cta", title: "Come and see us", body: "{{fact:showroomByAppointment}} at our Oshawa showroom, or book a free consultation at home." },
  ] satisfies Block[],
};
