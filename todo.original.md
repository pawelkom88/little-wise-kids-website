# Little Wise Kids — Production Launch Plan & TODO

Goal: 100% production-ready, fast, HTML-valid, accessible, SEO-rich Astro + Sanity + Cloudflare site.

---

## Phase 1 — Technical & Quick-Win Code Fixes (DONE)

- [x] Fix `npm run check:architecture` failure (extract inline `<script>` from `PoliciesExplorer.astro` and `WelcomePackSection.astro` to `.ts` modules; replace raw typography values with `tokens.css` variables)
- [x] Fix broken `.html.md` / `.html.txt` links in `SiteFooter.astro` (strip `.html` under `build.format: "file"`)
- [x] Exclude `admin.html`, `404.html`, and `thank-you.html` from `scripts/generate-ai-content.mjs`
- [x] Guard `ChildCare` JSON-LD against placeholder `ofstedUrn` (`"add later"`) and invalid `ofstedRecordUrl` (`"https://www.add later.com"`) in `buildBusinessSchema.ts`
- [x] Remove stray `,` text node inside `<svg class="icon">` in `src/components/icons/Icon.astro`
- [x] Add missing space in footer copyright (`© 2026 Little Wise Kids. All rights reserved.`)
- [x] Add `robots: "noindex, nofollow"` to `/thank-you` and `/404`, and add semantic `<h1>` to `/thank-you`
- [x] Fix `#contact-child-name` `autocomplete="off"` and Privacy Policy link (`/policies-procedures`) in `contact.astro`
- [x] Reuse `DOCUMENTS_MAILTO` & `DOCUMENTS_EMAIL` in `welcome-pack.astro`
- [x] Fix trailing slashes in `rss.xml.ts` (`trailingSlash: false`) and add missing 301 rules in `public/_redirects`
- [x] Update `public/llms.txt` with `/fees-funding`, `/welcome-pack`, `/policies-procedures`, `/blog`, and UK spelling `"programmes"`
- [x] Improve keyboard a11y: desktop header dropdown `:focus-within` + `aria-expanded`, `PoliciesExplorer` roving `tabindex` + Arrow/Home/End keys, Copy Email live-region announcement
- [x] Clear all 7 `npx astro check` hints and remove `<!--TODO: scroll to the form-->` in `FaqSection.astro`
- [x] Verified: `npx astro check` (0 errors/warnings/hints), `npm run test:security` (10/10), `npm run check:architecture` (pass), `npm run build` (pass)

---

## Phase 2 — Repo Cleanup, Performance & IA Refactor (MOSTLY DONE)

- [x] Move internal working drafts out of `public/assets/documents/websitecontent/` (31 MB: `About Us.pdf`, `OUTINGS POLICY.docx`, `Screen-Free Beginnings by Little Wise Kids .pdf`, `Website content Pawel .docx`) into `assets/content/websitecontent/` (not deployed publicly)
- [x] Slim down `src/pages/parents-information.astro` into a clean hub page linking to `/fees-funding`, `/welcome-pack`, and `/policies-procedures` (keeps unique sections: Starting School, Partnership & Settling In, plus `#welcome-pack`, `#fees-funding`, `#policies` anchors)
- [x] Remove duplicated `getPolicyDocuments()` / `getWelcomePackDocuments()` fetches from `src/pages/parents-information.astro`
- [ ] Compress `public/assets/documents/welcomepack/parents-guide-starting-lwk.pdf` (14.6 MB → ~1–2 MB), rebuild `little-wise-kids-welcome-pack.zip` (currently 21.5 MB), and update `fileSizeBytes` / `WELCOME_PACK_ZIP_SIZE` in `src/data/welcomePack.ts` *(skipped: Ghostscript `gs` not installed; compress via Preview/Adobe/Ghostscript and rebuild zip)*
- [x] Serve `/index.md` and `/index.txt` cleanly in `src/middleware.ts` (`next("/")`, `200`, `Content-Type`, `Vary: Accept`)
- [x] Update `public/auth.md` to accurately note that this is a public static website with no OAuth/agent registration APIs
- [x] Trim meta descriptions on `/policies-procedures` (139 chars) and `/welcome-pack` (142 chars) to ≤155 chars
- [x] Standardise external link `rel` attributes to `rel="noopener noreferrer"` (0 remaining `rel="noreferrer"` in `src/`)
- [x] Clarify `"UKHSA guidance · Published April 2022"` label on *Should I Keep My Child Off School?* (`src/data/policies.ts` + `PoliciesExplorer.astro`)
- [x] Verified: `npx astro check` (106 files, 0 errors/warnings/hints), `npm run test:security` (10/10), `npm run check:architecture` (pass), `npm run build` (pass)

---

## Phase 3 — Sanity CMS Content Updates (MOSTLY DONE via API)

- [ ] **Business Details**:
  - [ ] Enter real **Ofsted URN** and **Ofsted Record URL** (currently `"add later"` / `"https://www.add later.com"` — omitted from JSON-LD automatically by code)
  - [ ] Confirm and align **opening hours**: `7:30am – 5:30pm` (Admissions & Handbook) vs `7:30am – 6:00pm` (current Sanity/`/hours-nutrition`)
  - [ ] Confirm and align **session model**: full-day only (min 9h, Registration Form) vs morning session `Mon–Thu 7:30am–11:30am` (Admissions Policy) vs `7:30am–1:00pm` (`/hours-nutrition`)
  - [ ] Confirm and align **age range**: `0–4` (homepage meta) vs `6 months – 5 years` (Admissions Policy) vs `9 months – 5 years` (Handbook funded section)
  - [ ] Confirm primary phone number (`07456 326 016` Handbook vs `07940 272 844` Registration Form)
- [x] **Parents Page (Fees & Funding table)**: Replaced all 5 `"[Editable]"` rows with PDF-verified facts (`£12.00/hour`, min 9h/day, stretched 51-week funding with no consumables/top-ups, deposits £250–£400, £1/min late collection, £10/day + 10% late payment)
- [x] **Policy Documents**:
  - [x] Deleted test policy (`policy title 1 test`)
  - [x] Replaced all 6 one-sentence stubs (**GDPR / Privacy Policy** ICO `ZB584472`, **Safeguarding Policy** DSL Lukeba Fernando, **Complaints Policy** 24h/28d/3yr + Ofsted `0300 123 4666`, **Health and Safety Policy**, **Partnership Policy**, **Settling-In Process Policy**) with PDF-backed summaries & explicit categories
- [ ] **Gallery Photos (`/our-gallery`)**:
  - [x] Deleted the test iCloud/Picza screenshot (`alt="test desc"`)
  - [ ] Upload real, parent-consented nursery photos with natural UK English `altText`
- [x] **Blog Posts (`/blog`)**:
  - [x] Deleted all 9 old/test articles & drafts (including authors `paw` / `123`)
  - [x] Published 1 generic welcome article (`Welcome to Little Wise Kids`, slug `welcome-to-little-wise-kids`, author `Little Wise Kids Team`, no image) — verified in `/blog`, `/blog/welcome-to-little-wise-kids`, and `/rss.xml`
- [x] **Homepage & Subpage Copy**:
  - [x] Finished truncated homepage hero sentence (`"...sit at the heart of every day."`)
  - [x] Added comma in `/about-us` H1 (`"Rooted in Curiosity, Rising in Confidence"`)
  - [x] Fixed `"createand connect"` → `"create and connect"` and merged broken mid-sentence paragraph on `/multilingual-learning`
  - [ ] Replace remaining kebab-case filename `altText` on `/`, `/about-us`, and `/hours-nutrition` with natural UK English descriptions
- [x] **Security reminder**: Revoked/deleted the temporary `SANITY_API_TOKEN` in Sanity Manage

---

## Phase 4 — Final Verification & Launch

- [x] Fix `html-validate` across all 15 built HTML files (**323 → 8 errors**, 0 warnings; **12 of 15 pages at 0 errors**):
  - `hidden-focusable`: 180 → 0 (`inert` on closed `#mobile-menu`)
  - `tel-non-breaking`: 62 → 0 (`\u00a0` in `formatPhoneDisplay()`)
  - `unique-landmark`: 3 → 0 (`<div>` summary callouts on `/parents-information`)
  - `no-inline-style`: 62 → 5 (moved `SiteFooter`, `thank-you`, `policies-procedures`, `welcome-pack`, `parents-information` styles to CSS; remaining 5 are `SanityImage.astro` CLS aspect-ratio styles)
  - `prefer-native-element`: 15 → 2 (`<section aria-labelledby>` in `PoliciesExplorer` & `WelcomePackSection`; remaining 2 are `about-us.html` and `our-gallery.html` interactive cards)
  - `no-autoplay`: 1 (`about-us.html` decorative video)
- [ ] Run Playwright accessibility suite (`npm run test:a11y:chromium` — requires `npx playwright install` first since Chromium binary is not installed locally)
- [ ] Restart `astro dev` on `http://localhost:4321` (currently 500 due to stale Vite SSR dep-optimizer cache for `@astrojs_cloudflare_entrypoints_server.js`)
- [ ] Run Lighthouse audit against production build / live preview
- [ ] Verify email mailboxes (`info@littlewisekids.co.uk`, `documents@littlewisekids.co.uk`), SPF/DKIM/DMARC, Web3Forms delivery, and hCaptcha allowlist for `littlewisekids.co.uk`
- [x] Smoke-test live Cloudflare deployment (`workers.dev`): all 13 routes 200, `/index.md` & `/index.txt` 200, custom 404, all 14 PDFs + ZIP 200, sitemap, RSS, internal drafts blocked (404), interactive widgets passed
