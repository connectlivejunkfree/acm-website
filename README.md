# ACM Doors & Windows website

The new website for ACM Doors & Windows (Oshawa, Durham Region). Built with Next.js and meant to be hosted on Vercel. All text, contact details and business claims are plain files in the `content/` folder, so they can be changed without touching the code.

> **Status:** milestone 1 preview (homepage, design system, header, footer). Not launched. The client's current Wix site is live and has not been touched. Every business claim is still **pending** client confirmation and shows with a dotted underline in the preview.

## 1. One-time setup

You need **Node.js 22 LTS** (https://nodejs.org) and **Git**. Then, in Terminal, inside this folder:

```bash
npm install
```

## 2. See the website on your computer

```bash
npm run dev
```

Open http://localhost:3000. Press `Ctrl + C` to stop.

## 3. Check before publishing

```bash
npm run check
```

It runs a type check, lint, a full build and the content checks. It must end with **All checks pass, 0 failing.**

| Check | What it catches |
| --- | --- |
| claims | Wording we may not use yet: "best", percentages, savings, warranty lengths, guarantees, ENERGY STAR, financing, discounts, review counts, star ratings, permits, 24/7 |
| phone | Any phone link that isn't `tel:+1` and ten digits (the old site has broken ones) |
| structure | Missing or duplicate page heading, empty headings, unfilled text |
| indexing | A preview that Google could index, or a launch build that Google can't |
| photos and facts | Photo placeholders or unconfirmed claims left in a launch build |

## 4. Where to change things

| I want to change… | Open |
| --- | --- |
| A business claim (since 1983, North Star dealer, BBB, WSIB, install method…) | `content/business-facts.json` |
| Phone, email, address, hours, towns | `content/site.json` |
| Menu or footer links | `content/navigation.json` |
| Testimonials | `content/reviews.json` |
| Homepage wording | `content/pages/home.ts` |
| Colours, fonts, spacing | top of `src/app/globals.css` |

Claims have a `status`: **pending** (from the old site, waiting for the client), **confirmed** (client approved in writing) or **removed** (never shown). Only change a claim to confirmed after the client confirms it in writing, and note it in `docs/CLIENT-CONFIRMATIONS.md`.

## 5. Working with an AI coding agent

Claude Code reads `CLAUDE.md`, Codex reads `AGENTS.md`, Gemini CLI reads `GEMINI.md`. All three point to one shared rules file, `docs/PROJECT-RULES.md`, so every agent follows the same rules. Ask in plain words, for example:

- "The client confirmed BBB A+ in writing today. Mark it confirmed."
- "Change the hero headline to …, then run the checks and show me phone and desktop screenshots."

## 6. Publishing (once GitHub and Vercel are connected)

Every push to a branch makes a private Vercel preview. Nothing becomes the public website until the client approves launch and the domain is pointed to Vercel (`docs/PLAN.md`, milestone 5). To undo a bad publish: Vercel → Deployments → previous deployment → Instant Rollback.

## 7. Documents

| File | What it's for |
| --- | --- |
| `docs/PLAN.md` | Research summary, milestones and approval gates |
| `docs/DECISIONS.md` | Decisions made and why |
| `docs/CLIENT-CONFIRMATIONS.md` | What the client still has to confirm, and what they have confirmed |
| `docs/PROJECT-RULES.md` | Rules for every coding agent |
