# Premium competitor review (2026-11-30)

Why: ACM projects reportedly run from about $3,000 to $78,000 (Naveen's working figure, not yet confirmed by ACM). The site has to reassure high-ticket buyers, so we looked at how premium brands handle price, financing, consultations, products and proof. Builds on the 2026-11-28 research doc (see `docs/PLAN.md`).

| Pattern | Who does it | Adopted for ACM |
| --- | --- | --- |
| Price ranges by project size, labelled "not a quote" (8-10 windows $6,400 to $22,000+, etc.) | [Pella whole-house cost](https://www.pella.com/ideas/windows/replacement-window-cost/whole-house/) | Yes: four project tiers in `content/pricing.json`, numbers left blank until ACM confirms |
| Explain what drives cost instead of quoting | [Renewal by Andersen cost explained](https://www.renewalbyandersen.com/resources/articles/renewal-by-andersen-cost-explained) | Yes: six cost drivers under the tiers |
| Per-window price tables and calculators | [HomeStars](https://www.homestars.com/windows-doors/price-guides/window-replacement), [BuildersOntario](https://buildersontario.com/window-replacement-cost-calculator/), [Ecoline](https://www.ecolinewindows.ca/window-replacement-cost-in-ottawa/) | Not on the homepage (reads as budget shopping); a pricing guide page is reserved at `/pricing` for SEO |
| Financing as a soft line, no monthly figures | Renewal ("payment plans and promotional offers") | Slot only, shown in preview; hidden until ACM confirms a program |
| Low-commitment consultation with clear topics | Renewal 15-minute video consultation (pricing, financing, lead time) | Yes: "Start with a conversation, not a sales pitch" with three what-to-expect steps |
| Warranty terms spelled out | Renewal (20 / 10 / 2 years) | Placeholder fact, pending ACM's written terms |
| Collections and materials, architectural imagery, no prices | [Loewen](https://www.loewen.com/canada/), Marvin | Yes: "Product lines" section by material with brand names (pending dealer status) |
| Budget and project-size questions on the lead form | Common on premium sites; qualifies leads for Ads | Yes: optional budget band and project-size fields |
| Discount banners ("50% off installation") | Canadian Choice | No: cheapens a premium position |
