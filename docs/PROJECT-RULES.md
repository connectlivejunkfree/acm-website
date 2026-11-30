# Project rules (shared by every coding agent)

`CLAUDE.md`, `AGENTS.md` and `GEMINI.md` all point here. Change the rules in this file only.

## The project

New website for ACM Doors & Windows, a family-run window and door installer in Oshawa, Ontario, serving Durham Region homeowners. The current site (Wix, acmdoorsandwindows.com) stays live and untouched until the client approves launch. Research and the full plan: `docs/PLAN.md`. Decisions so far: `docs/DECISIONS.md`.

Stack: Next.js (App Router, static pages) + TypeScript, plain CSS with design tokens, hosted on Vercel. No database, CMS or sign-in. Add one only with a written reason in `docs/DECISIONS.md`.

## Where things live

| What | File |
| --- | --- |
| Every business claim (years, dealer status, BBB, WSIB, install method) | `content/business-facts.json` |
| Name, phone, email, showroom, hours, towns | `content/site.json` |
| Menu and footer links | `content/navigation.json` |
| Testimonials | `content/reviews.json` |
| Homepage wording | `content/pages/home.ts` |
| Colours, fonts, spacing | tokens at the top of `src/app/globals.css` |
| Shared parts (header, footer, mobile bar, form, photo slot, fact) | `src/components/` |
| Inner pages (windows, doors, egress, pricing, about...) | `content/pages/<page>.ts`, listed in `src/lib/pages.ts` |
| Prices | `content/pricing.json` |
| Photos and their status | `content/images.json` |
| What Aaron must review | `docs/FOR-AARON-REVIEW.md` |
| Forbidden wording | `scripts/checks/claims-patterns.json` |

## Content rules (non-negotiable)

- **Never invent a fact.** No reviews, ratings, review counts, warranties, certifications, prices, savings figures, product ratings or photos that the client has not supplied or confirmed.
- A claim is used through `<Fact k="..." />`, never retyped in a page. New claims go into `business-facts.json` with `status: "pending"` and a `source`.
- Only the client's written confirmation turns a fact to `confirmed`. Record who confirmed and when in `docs/CLIENT-CONFIRMATIONS.md`.
- `removed` facts render as nothing. Don't leave an empty heading or card behind.
- Photo spaces use `<PhotoSlot label="..." />` until a real ACM photo exists. Manufacturer photos may be used only as product images, never presented as ACM projects.
- Prices: `pricing.json` status `representative` means published market ranges, labelled as such on the page and cited; never present them as ACM's prices. Launch needs status `confirmed`.
- Stock photos: `images.json` status `sample`, tagged "Sample photo" in previews. Launch needs them replaced or approved.
- In page copy, write claims as `{{fact:key}}` so they come from the facts file.
- The quote form requests a callback. It never books or confirms an appointment.

## Checks (run after every change and report the result)

```
npm run check
```

This runs type check, lint, build and `check:content` (claims, phone links, headings, noindex on previews, no placeholders or pending markers in a launch build, fact keys). It must end with `All checks pass, 0 failing.`

Also look at the change in a browser at 390 px and 1440 px wide before calling it done.

## Safety

- Do not change, log in to, or submit forms on the client's live Wix site.
- No production deployment, DNS change, Google Business Profile, Search Console, Analytics or Ads change without the client's explicit approval.
- `NEXT_PUBLIC_REVIEW_MODE` stays unset (preview) until the approved launch. Previews must stay `noindex`.
- Never commit `.env.local` or any key. Never store customer enquiries in the repository.
- Keep changes small and on a branch; say what changed, which files, what it looks like, which checks passed and how to undo it.
- Approved parts (currently: none) must not be changed as a side effect of other work.
