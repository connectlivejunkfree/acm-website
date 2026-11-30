import type { Block } from "@/components/Blocks";

export const page = {
  title: "Contact and Free Consultation",
  description: "Book a free window and door consultation in Oshawa and Durham Region, call us, or visit the showroom by appointment.",
  blocks: [
    {
      type: "hero",
      eyebrow: "Contact",
      title: "Let's talk about your windows and doors.",
      intro: "Request a free consultation, call during business hours, or book a showroom visit to see products in person.",
      image: "entry-double-doors",
    },
    {
      type: "contact",
      title: "Request a free consultation",
      intro: "Tell us a little about the project and we will call you back to arrange a visit. This is a request, not a confirmed appointment.",
    },
    {
      type: "slot",
      title: "Map slot",
      body: "A map of the Oshawa showroom goes here once the public address is confirmed (the current site lists three addresses).",
    },
  ] satisfies Block[],
};
