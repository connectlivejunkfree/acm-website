import type { Block } from "@/components/Blocks";

export const page = {
  title: "Window and Door Projects in Durham Region",
  description: "Window and door installations across Oshawa, Whitby, Courtice, Bowmanville and Clarington.",
  blocks: [
    {
      type: "hero",
      eyebrow: "Projects",
      title: "Window and door projects across Durham Region.",
      intro: "A look at the kinds of homes and projects we work on, from a single entry door to every window in the house.",
      image: "home-brick-gable",
    },
    {
      type: "slot",
      title: "Sample photos",
      body: "Photos without a tag come from ACM's current website. Photos tagged 'Sample photo' are licensed stock stand-ins. All of them should be replaced with real ACM project photos, labelled by town and product.",
    },
    {
      type: "gallery",
      title: "Recent work",
      images: ["home-brick-colonial", "entry-double-doors", "home-shutters", "acm-living-room-windows", "acm-bay-window-seat", "acm-bright-room-windows", "home-siding", "patio-slider", "home-gable-glass", "acm-patio-doors", "basement-window"],
    },
    {
      type: "cards",
      tone: "paper",
      title: "Project stories",
      intro: "Short case studies help homeowners picture their own project. These show the format; real ACM projects will replace them.",
      columns: 3,
      items: [
        { name: "Whole-home windows, Whitby", tag: "Sample format", body: "Two-storey home, 18 windows replaced stud to stud, plus a new patio door. What changed for the homeowners, in their words.", image: "home-siding" },
        { name: "Entry system, Oshawa", tag: "Sample format", body: "Fibreglass entry door with two sidelites and decorative glass, replacing a drafty original door.", image: "entry-door-closeup" },
        { name: "Basement egress, Courtice", tag: "Sample format", body: "New egress window cut into a poured foundation for a basement bedroom, with well and drainage.", image: "basement-window" },
      ],
    },
    { type: "cta", title: "Thinking about a similar project?", body: "Tell us about your home and we will arrange a free consultation." },
  ] satisfies Block[],
};
