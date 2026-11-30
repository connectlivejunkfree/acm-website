# Plan

Full research and diagnosis (2026-11-28): https://claude.ai/artifact/EHjJh8rFXQbEnE5SBSvHbZ

## Summary

- Market: Durham Region homeowners (Oshawa, Whitby, Courtice, Bowmanville, Clarington). Residential replacement windows, entry and patio doors, basement egress windows.
- Current site: 6-page Wix brochure, no quote form, conflicting addresses and names, malformed phone links. Strong but buried claims: since 1983, family run, North Star dealer, stud-to-stud installs.
- Competitors seen by Durham searchers are mostly large GTA manufacturers (Nordik, Canadian Choice, Renewal by Andersen) selling on discounts and review volume.
- Positioning: the accountable family installer; lead SEO with egress windows and town pages.

## Milestones and gates

| Milestone | Delivers | Gate |
| --- | --- | --- |
| M0 Foundation | Repo, Next.js skeleton, agent docs, facts files, checks | Naveen |
| M1 Design system + homepage | Tokens, header, sticky mobile bar, footer, full homepage | Naveen, then shown to the client as the pitch |
| M2 Core pages | Windows, Doors, Egress, How we install, Contact, quote form to a test inbox | Naveen |
| M3 Client content | Confirmed facts, real photos, reviews, brand; town pages, projects gallery | Client (written fact sign-off) |
| M4 SEO, tracking, editing | Schema, sitemap, redirects for the 5 Wix URLs, GA4 and Ads conversion (off on preview), CMS decision | Naveen + client |
| M5 Launch | DNS to Vercel with approval; Wix kept 30 days as fallback | Client explicit go |

## Redirects planned for launch

| Old Wix URL | New URL |
| --- | --- |
| /windows | /windows |
| /doors | /doors |
| /egress | /egress |
| /testimonials | /about (reviews section) |
| /contact | /contact |

## Current state

M0 and M1 built locally on 2026-11-30. Waiting for a GitHub repository and Vercel connection to share a preview.
