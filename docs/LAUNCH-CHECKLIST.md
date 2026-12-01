# NC Marine Construction: Launch Checklist

Status: **draft, pending client review.** Nothing below has been confirmed with the client yet.

Launch gate: `npm run build && npm run check:placeholders` must report zero `TODO_CONFIRM` placeholders.

**2026-12-01:** the client asked for all on-page placeholder call-outs to be removed. Unconfirmed facts are now simply left off the pages (`Fact` renders nothing for them), so the launch gate passes. The open items in section 1 below are still open: they are just no longer visible on the site. Add each one to the site as the client supplies it.

## 1. Placeholders to confirm (all live in one place unless noted)

| Item | Where to fix | Notes |
|---|---|---|
| Owner name | `src/data/business.ts` > `owner.name` | |
| Owner story / bio | `business.ts` > `owner.bio` | Optional now: About page uses the client's own copy (2026-12-01) |
| Owner headshot or crew photo | `src/pages/about.astro` | Optional: not shown on the current About page |
| ~~Street address~~ | done 2026-12-01 | 511 Sound Rd, Holly Ridge, NC 28445. Make GBP match exactly. Optional: add `geo` lat/long once confirmed from GBP |
| ~~Hours~~ | done 2026-12-01 | Monday to Friday, 8 AM to 5 PM |
| ~~License~~ | done 2026-12-01 | Client wording: "Licensed general contractor" (`licenseLabel`). No license number shown anywhere, including the footer |
| Insurance carrier | `business.ts` > `insuranceCarrier` | |
| ~~Year founded~~ | done 2026-12-01 | 2015 |
| Google rating + count | `business.ts` > `googleRating` | Real, current numbers only; trust bar in `index.astro` |
| Warranty terms | `business.ts` > `warranty` | |
| Financing | `business.ts` > `financing` | Not rendered yet |
| Schema priceRange | `business.ts` > `priceRange` | |
| Google Business Profile URL | `business.ts` > `social.googleBusinessProfile` | |
| Town list + priority | `business.ts` > `areas` | Set by Dyno 2026-11-19: Surf City, Hampstead, Topsail Beach, North Topsail Beach (no Wilmington). Confirm the client is happy to drop the other towns |
| ~~Permits~~ | done 2026-12-01 | Client About copy: help with design and layout plus all CAMA, Army Corps of Engineers and county/city permitting. FAQ updated |
| Lead time | `business.ts` > `leadTime` | Not rendered yet |
| Publishable price ranges | Service page template `src/pages/services/[slug].astro` ("How much does it cost?") | Per-service figures; consider a `priceRange` field in each service file |
| ~~SMS consent wording~~ | done 2026-12-01 | Current wording approved by the client |
| Privacy policy approval | `src/pages/privacy.astro` | Client/counsel review |
| Dredging | removed 2026-11-19 | Client does not offer dredging. Do not add it back |
| North Topsail case study | `src/content/projects/north-topsail-beach-seawall-dock-lifts.md` | Unpublished 2026-12-01 (`draft: true`, client asked to remove the case study section). Data still feeds the home supplier strip. To republish: year, photos, challenge/solution/timeline, then `draft: false` |
| Tide Tamer as the lift brand on that project | `boat-lifts.md` FAQ | Brief lists Tide Tamer as a supplier credit; confirm |
| ~~Photo permission~~ | done 2026-12-01 | Client confirmed permission to use all supplied photos. Towns per photo provided by Dyno 2026-11-19 (Hampstead: seawall pier, cabinet, composite covered pier; Topsail Beach: marsh gazebo, walkway build, gangway/floating dock; Surf City: long pier with lifts, twin lifts x2, pier bench) |

## 2. Other decisions (not rendered as placeholders)

- [ ] Keyword research for the new target towns (e.g. "dock builder Topsail Island", "boat lift Surf City", "bulkhead Hampstead NC") before launch; brief section 7 keyword map targets Wilmington and is outdated.
- [ ] GBP service areas: set to Surf City, Hampstead, Topsail Beach, North Topsail Beach to match the site.

- [ ] Mobile (808) 443-9412: publish? Set `phones.publishMobile` in `business.ts`. 808 is a Hawaii area code.
- [ ] Can the office line (910) 465-1712 receive texts? It powers the "Text" button (`phones.text`). If not, point it at a textable number.
- [ ] Branded email on the site domain (currently ncmarineinc@gmail.com).
- [ ] www vs apex: `src/data/site-url.mjs`, then enforce with a Cloudflare redirect rule.
- [ ] Brand palette and type: current direction in docs/DESIGN.md (dark theme, gold CTA, Outfit + Work Sans). Confirm against logo/truck wrap.
- [ ] Jet ski / PWC lift photo needed. Home page hides the Jet Ski card until one is added to `servicePhotos` in `src/pages/index.astro` (service page stays live).
- [ ] Higher resolution photos. Supplied photos are 740 px wide; the home hero needs ~1600 px+.
- [ ] Photo upload on the estimate form (brief: optional). Not built yet: needs storage (e.g. Cloudflare R2) decided first.
- [ ] Brands they install regularly beyond CMI, WaveArmor, Tide Tamer (decking, float drums, lift brands).

## 3. Integrations (CJ / Dyno)

- [ ] Cloudflare Pages project connected to GitHub, build `npm run build`, output `dist`.
- [ ] Env vars in Cloudflare (never in the repo): `GHL_WEBHOOK_URL`, `LEAD_COPY_WEBHOOK_URL` and/or `RESEND_API_KEY` + `LEAD_COPY_EMAIL` (+ `LEAD_FROM_EMAIL`), `TURNSTILE_SECRET_KEY`.
- [ ] Confirm GHL routing for the webhook.
- [ ] Turnstile site key in `business.ts` > `integrations.turnstileSiteKey`.
- [ ] GA4 measurement ID in `integrations.ga4Id`; mark `generate_lead` as a key event. `click_to_call`, `click_to_text`, `estimate_cta` events are already wired.
- [ ] Optional: Microsoft Clarity ID.
- [ ] Google Search Console + Bing Webmaster Tools verified; IndexNow enabled.

## 4. QA (brief section 10). Results from the Phase 1 to 2 build

- [x] `npm run build` passes with no warnings
- [x] `npm run check:static`: name, phone, single H1, canonical, JSON-LD, meta description present in raw HTML on every template
- [x] Unique titles on all pages; no broken internal links (scripted check)
- [ ] Lighthouse mobile (not run yet: the Lighthouse download was blocked in the build environment; run on the Cloudflare preview URL)
- [ ] Rich Results Test + Schema.org validator on Home, a service page, the FAQ and the project page
- [ ] Form end to end: lead lands in GHL **and** the Dyno copy inbox; thank-you fires `generate_lead`
- [ ] NAP identical in footer, schema, contact page and GBP
- [ ] Keyboard navigation and contrast pass (manual)
- [ ] Redirects tested for every old URL

## 5. Cutover

- [ ] Crawl the old GoDaddy site and add every URL to `public/_redirects` (only the brief's examples are there now; the old site could not be reached from the build environment)
- [ ] Final `check:placeholders` passes
- [ ] DNS cutover (CJ)
- [ ] Submit sitemap (`/sitemap-index.xml`) to Google and Bing; request indexing for key pages
- [ ] Update the GBP website link
