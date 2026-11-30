import type { Block } from "@/components/Blocks";

export const page = {
  title: "Service Areas: Oshawa, Whitby, Courtice, Bowmanville and Clarington",
  description:
    "Window and door replacement for homeowners in Oshawa, Whitby, Courtice, Bowmanville, Clarington and surrounding Durham Region communities.",
  blocks: [
    {
      type: "hero",
      eyebrow: "Service areas",
      title: "Local to Durham Region.",
      intro: "Our showroom is in Oshawa, and we install windows and doors in homes across the surrounding communities.",
      image: "home-blue-two-storey",
    },
    {
      type: "towns",
      title: "Communities we serve",
      intro: "Not sure if we cover your street? Call us and ask.",
      towns: [
        { name: "Oshawa", body: "Home to our showroom. From older homes near downtown to newer subdivisions in the north end, we replace windows, entry doors and patio doors and add basement egress windows." },
        { name: "Whitby", body: "Window and door replacement for Whitby homes, from single entry doors to whole-home window projects." },
        { name: "Courtice", body: "Replacement windows, entry systems and patio doors for Courtice homes, a short drive from our Oshawa showroom." },
        { name: "Bowmanville", body: "Windows and doors for Bowmanville's historic core and newer developments alike, with styles to suit each." },
        { name: "Clarington", body: "Windows, doors and egress windows for homes across Clarington." },
        { name: "Surrounding areas", body: "Outside these towns? Call to check whether we can help." },
      ],
    },
    {
      type: "slot",
      title: "Town pages and map",
      body: "Each town will get its own page with local projects and reviews for local search, plus a service-area map. Towns served are to be confirmed by Aaron.",
    },
    { type: "cta", title: "Book a consultation in your area", body: "Tell us where you are and what you need, and we will arrange a visit." },
  ] satisfies Block[],
};
