# SEO foundation changes (branch `seo/foundation`)

Status: local only, waiting for owner approval. Nothing has been pushed or deployed.
Based on the live site commit `f3c67f0` (main) and the drafts in `RCS-SEO-Drafts` (02, 03, 04).

## What changed

### Phone, location and sitewide text
- Public phone is now (206) 973-6485 everywhere, including the Call (`tel:+12069736485`) and Text (`sms:+12069736485`) buttons. The old 206-920-2256 number no longer appears anywhere.
- Footer city changed from "Seattle, WA" to "Kirkland, WA".
- Footer tagline now reads "Junk removal and cleanouts across Greater Seattle & the Eastside." (was "Retail junk removal across...").
- The Retail Companies business page description now starts "Junk removal support for retail stores..." so the phrase "Retail junk removal" is gone from the whole site. The README's first line was updated the same way.

### Homepage
- Title: "Junk Removal Seattle & Eastside, Same-Day Pickup | Rain City Sanitation".
- Meta description: "Local junk removal in Seattle, Kirkland, Bellevue and Redmond. Pickups start at $60. Text a photo for a fast quote. Furniture, appliances, yard waste, cleanouts. Evenings and weekends available."
- Eyebrow: "Local Junk Removal | Greater Seattle & Eastside".
- H1: "Junk Removal in Seattle and the Eastside, Fast Quotes, Fair Prices".
- Sub-headline keeps the original sentence and adds "Text a photo and we'll reply with a price." A bold "Pickups start at $60." line sits under it.
- "Start Shopping" button is now "Start my estimate".
- Reviews box: the note "Curated Rain City testimonials while the live Google connection is being finalized" is now "Rated 5.0 on Google." No review count is shown. If Google API keys are added later, the existing code still shows the real count from Google.
- New "Outdoor cleanup from the same local crew" section linking to the three new service pages.

### Instant quote
- Item label "Retail-style estimate" is now "Price each". All item prices are unchanged.

### Search engine tags (every page)
- Each page has its own canonical URL (for example `https://www.raincitysanitation.com/what-we-take`).
- Each page has Open Graph and Twitter card tags (title, description, URL, image). The share image is `public/og-image.jpg`, a 1200x630 crop of the existing garage cleanout before/after photos (`gallery-project-before.jpg` and `gallery-project-after.jpg`).
- Existing page titles were kept, now written out in full as "Page | Rain City Sanitation".

### Business schema (LocalBusiness JSON-LD)
- Uses the JSON from draft 02: Kirkland address, +1-206-973-6485, service description and the 15 service-area cities.
- Now a plain `<script type="application/ld+json">` rendered on the server, so it is in the HTML that Google reads. It used to be added by client-side `next/script`.
- `sameAs` lists only the Instagram profile. No `aggregateRating`.
- The separate client-side "Organization" snippet (name and slogan only) was removed because the LocalBusiness schema replaces it.

### New pages
- `/storm-debris-yard-waste-removal`: draft 03 text, Service and FAQPage schema, existing truck/trailer photo (`gallery-truck.jpg`, crew unloading at a disposal facility).
- `/roof-moss-removal`: draft 04 page A, Service and FAQPage schema, no photo (there is no roof photo in `/public`).
- `/pressure-washing`: draft 04 page B, Service and FAQPage schema, existing driveway pressure-washing photo (`gallery-clean-finish.jpg`). The commercial sidewalks item links to the Retail Companies page, and the "Pairs well with" cards link to roof, storm, real estate and property management pages.
- FAQ answers are now always in the page HTML (hidden until opened) so they match the FAQ schema. The accordion looks and works the same.

### Navigation and internal links
- Desktop header: new "Services" dropdown (Junk Removal, Storm & Yard Waste, Roof Moss Removal, Pressure Washing, Business Services).
- Mobile header: new "Menu" button with the same services plus the other site links. Before this there was no navigation on phones.
- Footer: new "Services" list with the same five links.
- What We Take: the Yard Debris card links to the storm page, and a new "Storm debris, roof moss and pressure washing" section links to all three new pages.

### Sitemap and robots
- `sitemap.xml` includes the three new pages (21 URLs total).
- Each URL has its own last-modified date instead of the build time: 2026-12-23 for pages changed in this update (home, the three new pages, instant quote, what we take, retail companies) and 2026-05-14 for pages unchanged since the original launch. Update the dates in `app/sitemap.ts` when a page changes.
- `robots.txt` is unchanged (allows everything and points to the sitemap).

## Left out (draft lines with unresolved brackets or unconfirmed facts)
1. Draft 02 reviews note: "by [N] customers" and the "[Read our Google reviews]" link. Shown as "Rated 5.0 on Google." with no count and no link.
2. Draft 02 schema `sameAs`: "[Google Business Profile URL]" and "[Facebook page URL]". Only Instagram is listed.
3. Draft 02 logo strip: the real-estate brokerage name was removed from the client list (Night redesign). The trust line is now "Trusted by local real estate agents".
4. Draft 03 FAQ "Will the city's yard-waste cart take storm debris?" was left out. It still says to verify the Seattle Public Utilities and Republic/Waste Management extra-bundle rules.
5. Draft 03 "Rated 5.0 on Google by [N] local customers. [Link to reviews]" is shown as "Rated 5.0 on Google".
6. Draft 03 photo slots (brush pile IMG_3153, branch trailer, cut logs) were not used. These photos are not in `/public` and still need the owner to confirm they're from his own jobs.
7. Draft 04 roof step 2: "[Confirm the product type and whether it's safe for plants and pets.]" was dropped. Resolved in round 4: the owner confirmed a moss treatment is part of the shingle-cleaning step; no product is named.
8. Draft 04 roof step 3: "[Confirm whether gutters are cleared as part of the job.]" was dropped. The page doesn't claim gutter cleaning.
9. Draft 04 roof meta description: "gutters left clean" is now "debris hauled away" because gutter clearing is unconfirmed.
10. Draft 04 roof FAQ "Do you pressure wash roofs? ... [Confirm.]" was left out.
11. Draft 04 roof FAQ "When's the best time? [Owner to answer]" was left out.
12. Draft 04 roof "Rated 5.0 on Google. [Link]" is shown without a link.
13. Draft 04 roof photo slots (before/after roof photos) are pending owner confirmation, so the page has no photo.
14. Draft 04 pressure washing FAQ "Will it damage my surface? [Owner to answer]" was left out.
15. Draft 04 pressure washing photo slots: the owner still has to supply before/after shots. For now the page uses the existing driveway photo already in `/public`.

## How to deploy (after the owner approves)
1. From this folder, push the branch: `git push origin seo/foundation`.
2. On GitHub (info229/rain-city-sanitation-site), open a pull request from `seo/foundation` into `main`. If Vercel is connected, the pull request gets a preview URL you can check first.
3. Merge the pull request. If the Vercel project is connected to the repo, it deploys `main` to production automatically.
4. After it's live, submit `https://www.raincitysanitation.com/sitemap.xml` in Google Search Console and use URL Inspection on the three new pages.

## Night redesign, round 3

- Adding job photos: drop images into `public/img/jobs/<service>/` (`roof`, `pressure-washing`, `junk`, `storm`) and redeploy. They appear in that page's "Our work" gallery automatically, and the file name becomes the caption (e.g. `driveway-before.webp` becomes "Driveway before"). Remove EXIF/location data first, and avoid faces, license plates and house numbers. Until a folder has photos, the page shows a "Job photos coming soon" placeholder.
- Before/after pairs live in `lib/work.ts`.
- Instant quote: prices in `lib/estimator.ts` are unchanged. Only the flow changed (one screen, live range, text-a-photo CTA). The old approval form was removed from the page; `app/api/estimate-approval` is no longer called.

## Night redesign, round 4: SEO polish

### Keyword-to-page map (one owner per keyword group)
| Page | Primary keywords | Notes |
|---|---|---|
| `/` | Rain City Sanitation, junk removal + roof moss + pressure washing, Kirkland & Seattle | Brand and multi-service hub. Links out to each service page instead of competing with them. |
| `/junk-removal` | junk removal Seattle / Eastside / Kirkland / Bellevue | Only page targeting the head term. |
| `/roof-moss-removal` | roof moss removal, roof cleaning Seattle / Eastside | |
| `/pressure-washing` | pressure washing, power washing Kirkland / Seattle | |
| `/storm-debris-yard-waste-removal` | storm debris removal, yard waste removal, downed tree cleanup | |
| `/instant-quote` | junk removal cost, junk removal price estimate | Transactional (calculator). |
| `/blog/junk-removal-cost-seattle-eastside` | how much does junk removal cost | Informational; links to `/instant-quote` so the two support each other instead of competing. |
| `/blog/what-affects-junk-removal-pricing` | junk removal pricing factors | |
| `/blog/how-to-get-the-fastest-junk-removal-quote` | fast junk removal quote | |
| `/blog/what-we-take-and-what-needs-approval` | restricted / approval items | Long tail; `/what-we-take` owns the main "what we take" query. |
| `/what-we-take` | junk removal items, what junk removal takes | |
| `/areas-we-serve` | service areas, King County, south Snohomish County, city names | |
| `/business-services` | commercial junk removal Seattle | |
| `/business-services/*` | contractor debris removal, listing cleanouts for agents, junk removal for retail stores, property management junk removal, municipal junk removal | One audience each. "Retail junk removal" is still avoided as a phrase (see SEO foundation notes). |
| `/blog`, legal pages | blog hub, policy pages | Not targeting service keywords. |

### What changed
- Titles: every page has a unique title of 60 characters or less, primary keyword first, brand last. The home title leaves out the city to stay under 60; the H1 carries "Kirkland & Seattle".
- Descriptions: every page has a unique 140 to 155 character description with a benefit, the $60 starting price where it applies, and a call to action (mostly "Text a photo for a quote").
- Canonical, Open Graph and Twitter tags come from `pageMetadata()` in `lib/seo.ts` (absolute `https://www.raincitysanitation.com/...` URLs). The storm and pressure washing pages use their own real job photos as OG images (`public/og/`); other pages use the default `/og-image.jpg`. Blog posts use `og:type` article.
- Headings: exactly one H1 per page with the primary keyword and a location. On the three scroll-scene pages and the home page, the H1 is the small eyebrow line above the big headline (styled the same as before), so the scroll-scene intro headline stays an H2. Scene step cards are now H3s.
- Structured data (`lib/schema.ts`): one sitewide LocalBusiness + HomeAndConstructionBusiness with @id, logo, image, phone, email, priceRange, City areaServed, locality/region/country only, Mo to Su 08:00 to 21:00, hasMap, sameAs (Facebook, Instagram, Google Maps) and an OfferCatalog of the 4 services. Service pages add Service (provider by @id), BreadcrumbList and FAQPage built from the same arrays that render the visible FAQs. Blog posts add BlogPosting and BreadcrumbList. Industry pages add BreadcrumbList. No AggregateRating or Review markup anywhere.
- Sitemap lists all 22 routes with a fixed lastModified; robots allows everything except `/api/`. Every route is linked from the nav, footer or its hub page.
- Footer: all services, site links, policies, all 15 cities, hours, WA L&I license RAINCCS762QG, Facebook / Instagram / Google Maps links. No street address.
- Breadcrumbs (visible plus schema) on the 4 service pages, blog posts and industry pages. Service pages link to each other with descriptive anchors.
- Copy: cut filler ("No call-center feel", "cleaner, faster", "hassle-free", "big-company hassle", "generic dispatch service", "feel heavy or corporate", etc.). Each service page states what, where, price or "text a photo for a price", and how to book in the first screen. New FAQs: what we take, how pricing works, same-day or next-day, do I need to be home, do you cut trees (small yes, large evergreens no), roof moss process.
- Images: descriptive alt text; no image uses `priority` because the LCP element on every page is server-rendered text (hero copy is in the HTML, scroll scenes enhance after load).
- Icons and app: `app/icon.png`, `app/apple-icon.png`, `app/manifest.ts` (navy theme `#07121F`). The 715 KB `public/favicon.png` is no longer referenced in the head.
- Accessibility: links that said "Read article", "View page" or "Explore page" now have descriptive text or screen-reader text; decorative letter badges are hidden from screen readers. `lang="en"`, skip link and theme-color were already in place.
- Client bundles: the estimator and scroll-scene engine are small (about 11 KB and 29 KB of source). The scene markup strings (largest about 72 KB, roof) are sent in the page payload; worth moving to static HTML later if page weight becomes a concern.

### Owner to confirm (all resolved; no `[OWNER TO CONFIRM]` notes remain in code)
1. Resolved: customers do not need to be home. The "Do I need to be home?" FAQ now says most jobs can be contactless and we text photos when the job is done. It appears on the junk, storm, roof and pressure washing pages (visible FAQ and FAQPage schema share the same text).
2. Resolved: payment FAQ now reads "We take all major forms of payment and can send a digital receipt or invoice. Businesses can be invoiced." No brands listed.
3. Resolved: the shingle-cleaning step includes a moss treatment. Roof copy, step cards (page and scroll scene: "Clean & treat shingles"), FAQ, meta description and Service schema now say we inspect, remove moss by hand, clean and treat the shingles, then clear the gutters. No product name or longevity claim.
4. Resolved: the owner set construction debris at $375 per ton. Updated in `lib/data.ts` (price list), `lib/estimator.ts` (the per-ton constant only) and the contractor page copy in `lib/content.ts`.
## Analytics (branch `tracking/ga4`, owner approved)

- GA4 (`G-JRXBPWWZHJ`, set in `lib/analytics.ts`) loads through `next/script` (afterInteractive) in `app/layout.tsx`, in production builds only. It's the standard gtag snippet, so Search Console can verify ownership through it.
- `components/lead-tracking.tsx` (mounted once in the layout) listens for clicks and sends `click_call` (tel:), `click_text` (sms:) and `click_email` (mailto:) with `link_location` and `page_path` only. The instant quote text buttons also send `quote_text` with `estimate_low` and `estimate_high` (numbers). No phone numbers, message bodies or personal info are sent. If gtag isn't loaded, it does nothing.
- `link_location` values come from `data-track`: header, hero, mbar, footer, scene-cta, quote-bar, plus quote-card (desktop estimate card), cta-band (home bottom band), page-cta (in-page CTA groups) and before-after (home placeholder tile). Anything else is sent as `other`.
- Privacy policy: new "Google Analytics and cookies" section with links to Google's privacy policy and the opt-out add-on. Last updated December 23, 2026.
- No cookie banner, Meta Pixel or chat widget.