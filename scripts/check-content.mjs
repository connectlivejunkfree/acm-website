// Automatic checks on the built pages. Run after `npm run build`:
//   npm run check:content
// Every check prints the page and the problem. Exit code 1 means fix before publishing.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const appDir = join(root, ".next/server/app");
const reviewMode = process.env.NEXT_PUBLIC_REVIEW_MODE !== "false";
const failures = [];
const notes = [];
const fail = (check, page, msg) => failures.push(`[${check}] ${page}: ${msg}`);

if (!existsSync(appDir)) {
  console.error("No build found. Run `npm run build` first.");
  process.exit(1);
}

// 1. Content files are consistent -------------------------------------------
const facts = JSON.parse(readFileSync(join(root, "content/business-facts.json"), "utf8"));
const statuses = new Set(["confirmed", "published", "pending", "removed"]);
for (const [key, f] of Object.entries(facts)) {
  if (key.startsWith("_")) continue;
  if (!statuses.has(f.status)) fail("facts", "business-facts.json", `"${key}" has status "${f.status}"`);
  if (!f.text) fail("facts", "business-facts.json", `"${key}" has no text`);
  if (!f.source) fail("facts", "business-facts.json", `"${key}" has no source`);
}
for (const file of readdirSync(join(root, "content/pages"))) {
  const src = readFileSync(join(root, "content/pages", file), "utf8");
  const used = [
    ...[...src.matchAll(/fact: "(\w+)"/g)].map((m) => m[1]),
    ...[...src.matchAll(/\{\{fact:(\w+)/g)].map((m) => m[1]),
    ...[...src.matchAll(/(?:proof|points|facts): \[([^\]]*)\]/g)].flatMap((m) => [...m[1].matchAll(/"(\w+)"/g)].map((x) => x[1])),
  ];
  for (const k of used) if (!facts[k]) fail("facts", `content/pages/${file}`, `refers to unknown fact "${k}"`);
}

// Prices: representative market ranges are allowed in previews only; launch needs ACM-confirmed prices
const pricing = JSON.parse(readFileSync(join(root, "content/pricing.json"), "utf8"));
for (const t of [...pricing.tiers, ...(pricing.reference || [])]) {
  const name = t.key || t.item;
  if ((t.from != null || t.to != null) && !["confirmed", "representative"].includes(pricing.status))
    fail("pricing", "content/pricing.json", `"${name}" has a number but pricing status is "${pricing.status}"`);
  if (t.from != null && t.to != null && t.from >= t.to) fail("pricing", "content/pricing.json", `"${name}" from >= to`);
  if (t.source && !pricing.sources?.[t.source]) fail("pricing", "content/pricing.json", `"${name}" cites unknown source "${t.source}"`);
}
if (!reviewMode && pricing.status !== "confirmed")
  fail("pricing", "content/pricing.json", `launch build with pricing status "${pricing.status}"; ACM must confirm prices first`);

// Images: stock samples are allowed in previews only
const images = JSON.parse(readFileSync(join(root, "content/images.json"), "utf8"));
const samples = Object.entries(images.items).filter(([, i]) => i.status === "sample").map(([k]) => k);
if (!reviewMode && samples.length) fail("images", "content/images.json", `${samples.length} sample stock photos still in use`);

// Testimonials: every one needs a name, a source and verbatim text
const reviewsFile = JSON.parse(readFileSync(join(root, "content/reviews.json"), "utf8"));
for (const r of reviewsFile.items) {
  if (!r.name || !r.source) fail("reviews", "content/reviews.json", `testimonial "${r.quote}" has no name or source`);
  if (!r.full?.join(" ").includes(r.quote.replace(/\.$/, "")))
    fail("reviews", "content/reviews.json", `excerpt for ${r.name} is not taken word for word from the full text`);
}

// 2. Built pages ------------------------------------------------------------
const claims = JSON.parse(readFileSync(join(root, "scripts/checks/claims-patterns.json"), "utf8"));
const pages = readdirSync(appDir).filter((f) => f.endsWith(".html") && !f.startsWith("_") && !f.startsWith("["));
let photoSlots = 0;

const visibleText = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&rsquo;|&#39;/g, "'")
    .replace(/\s+/g, " ");

for (const file of pages) {
  const page = "/" + file.replace(/\.html$/, "").replace(/^index$/, "");
  const html = readFileSync(join(appDir, file), "utf8");
  const text = visibleText(html);
  // Preview-only notes for the reviewer (review slots) are not customer-facing claims.
  // Testimonials are clients' own published words (sourced in content/reviews.json), not ACM's claims.
  const claimText = visibleText(
    html.replace(/<div class="review-slot"[\s\S]*?<\/div>/g, " ").replace(/<blockquote[\s\S]*?<\/blockquote>/g, " "),
  );

  // claims
  for (const rule of claims.forbidden) {
    for (const m of claimText.matchAll(new RegExp(rule.pattern, "gi"))) {
      const allowed = claims.allow.some((a) => a.id === rule.id && claimText.slice(m.index - 40, m.index + 60).includes(a.text));
      if (!allowed) fail("claims", page, `${rule.why}: "...${claimText.slice(Math.max(0, m.index - 30), m.index + 40).trim()}..."`);
    }
  }

  // phone links must be tel:+1 and ten digits
  for (const m of html.matchAll(/href="tel:([^"]*)"/g)) {
    if (!/^\+1\d{10}$/.test(m[1])) fail("phone", page, `bad tel link "tel:${m[1]}"`);
  }

  // exactly one h1, no empty headings
  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) fail("structure", page, `${h1s.length} h1 headings (need exactly 1)`);
  for (const m of html.matchAll(/<(h[1-3])[^>]*>([\s\S]*?)<\/\1>/g)) {
    if (!visibleText(m[2]).trim()) fail("structure", page, `empty <${m[1]}>`);
  }
  if (/\{\{|undefined|\[object Object\]/.test(text)) fail("structure", page, "unfilled placeholder or undefined value in text");

  // every page has a title and a description-or-is-a-placeholder
  if (!/<title>[^<]+<\/title>/.test(html)) fail("seo", page, "no <title>");

  // preview builds must never be indexable; launch builds must be indexable
  const noindex = /<meta name="robots" content="noindex/.test(html);
  if (reviewMode && !noindex) fail("indexing", page, "preview page is missing noindex");
  if (!reviewMode && noindex) fail("indexing", page, "launch build is still noindex");

  // photo placeholders are fine in preview, never at launch
  const slots = (html.match(/class="photo-slot /g) || []).length;
  photoSlots += slots;
  if (!reviewMode && slots) fail("photos", page, `${slots} photo placeholders left`);
  if (!reviewMode && /class="fact-pending"/.test(html)) fail("facts", page, "pending-claim marker in a launch build");
  if (!reviewMode && /class="price price--pending"/.test(html)) fail("pricing", page, "price placeholder in a launch build");
}

// 3. Report -------------------------------------------------------------------
const pendingFacts = Object.entries(facts).filter(([k, f]) => !k.startsWith("_") && f.status === "pending").length;
notes.push(`${pages.length} pages checked; ${pendingFacts} facts still pending client confirmation; ${photoSlots} photo placeholders.`);
for (const n of notes) console.log(n);
if (failures.length) {
  console.log(`\n${failures.length} failing:`);
  for (const f of failures) console.log("  " + f);
  process.exit(1);
}
console.log("All checks pass, 0 failing.");
