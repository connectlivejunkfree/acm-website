import type { Block } from "@/components/Blocks";

export const page = {
  title: "How We Install Windows and Doors",
  description:
    "How a family-run Durham installer replaces windows and doors: consultation, exact measurement, stud-to-stud or retrofit installation, sealing, trim, clean-up and aftercare.",
  blocks: [
    {
      type: "hero",
      eyebrow: "How we install",
      title: "A good window installed badly is a bad window.",
      intro:
        "The product matters, but the installation decides how a window or door performs for the next few decades. Here is how we do it, and why.",
      image: "install-window",
    },
    {
      type: "facts",
      title: "Who you deal with",
      facts: ["family", "noCommission", "ownerOversees", "since", "wsib"],
    },
    {
      type: "steps",
      title: "From first call to final clean-up",
      steps: [
        { name: "Consultation", body: "We visit, look at every opening, ask how you use each room and talk through products and budget. No pressure, no commissioned salesperson." },
        { name: "Exact measurement", body: "Each opening is measured carefully, inside and out, so the new windows and doors are made to fit." },
        { name: "Installation day", body: "We protect floors and furniture, remove the old units, install the new ones level, plumb and square, insulate and seal." },
        { name: "Finishing and aftercare", body: "Interior trim and exterior capping are finished, the site is cleaned, and we walk you through operation and care. {{fact:serviceWhatWeSell}}." },
      ],
    },
    {
      type: "split",
      tone: "paper",
      eyebrow: "Our approach",
      title: "Why we prefer stud-to-stud installation",
      image: "install-detail",
      body: [
        "{{fact:studToStud.long}}",
        "Taking the opening back to the studs lets us see and fix what is hidden: rot, gaps, missing insulation or past water damage. The new window is then insulated and sealed into a sound opening, not into an old frame.",
        "Retrofit installation still has its place, for example where the existing frames are sound and the budget is tight. We explain the trade-off for each opening before you decide.",
      ],
      link: { label: "Compare the two methods", href: "/windows" },
    },
    {
      type: "slot",
      title: "Video slot",
      body: "ACM already has an installation video on YouTube (linked from the current site). It can be embedded here once Aaron confirms it is current and approves its use.",
    },
    {
      type: "faq",
      items: [
        { q: "Do I need to be home during the installation?", a: "Someone should be home at the start and end of the day so we can walk through the work. Many clients carry on with their day while we work." },
        { q: "What happens to my old windows and doors?", a: "{{fact:quoteIncludes}}" },
        { q: "What warranty do I get?", a: "{{fact:warranty}}. We give you the warranty terms in writing with your quote." },
      ],
    },
    { type: "cta", title: "Want to see the difference for yourself?", body: "Book a free consultation, or visit the showroom by appointment to see the products and how they are installed." },
  ] satisfies Block[],
};
