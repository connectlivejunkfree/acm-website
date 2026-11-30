import type { Block } from "@/components/Blocks";

export const page = {
  title: "Testimonials",
  description:
    "What homeowners in Oshawa, Whitby and Durham Region say about ACM PRO Windows & Doors: replacement windows, bay windows and careful, clean installations.",
  blocks: [
    {
      type: "hero",
      eyebrow: "Testimonials",
      title: "In our clients' own words.",
      intro: "Letters and notes from homeowners we have worked with across Durham Region, published with their names.",
      image: "acm-living-room-windows",
    },
    { type: "reviews", full: true, title: "What clients say" },
    { type: "brands" },
    { type: "cta", title: "Ready to talk about your windows or doors?", body: "Book a free consultation and see why clients recommend us to their neighbours." },
  ] satisfies Block[],
};
