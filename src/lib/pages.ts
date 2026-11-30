import type { Block } from "@/components/Blocks";
import { page as windows } from "../../content/pages/windows";
import { page as doors } from "../../content/pages/doors";
import { page as egress } from "../../content/pages/egress";
import { page as howWeInstall } from "../../content/pages/how-we-install";
import { page as pricing } from "../../content/pages/pricing";
import { page as about } from "../../content/pages/about";
import { page as projects } from "../../content/pages/projects";
import { page as serviceAreas } from "../../content/pages/service-areas";
import { page as contact } from "../../content/pages/contact";
import { page as testimonials } from "../../content/pages/testimonials";

export type Page = { title: string; description: string; blocks: Block[] };

/** Every inner page, by its web address. Add a page: create content/pages/<slug>.ts and list it here. */
export const pages: Record<string, Page> = {
  windows,
  doors,
  egress,
  "how-we-install": howWeInstall,
  pricing,
  about,
  projects,
  "service-areas": serviceAreas,
  testimonials,
  contact,
};
