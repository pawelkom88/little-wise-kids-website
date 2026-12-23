# Little Wise Kids — Production Launch Plan & TODO

Goal: prod-ready, fast, HTML-valid, accessible, SEO-rich Astro + Sanity + Cloudflare site.

---

## Phase 1 — Technical & Quick-Win Code Fixes (DONE)

- [x] Fix `npm run check:architecture` (extract inline `<script>` from `PoliciesExplorer.astro` + `WelcomePackSection.astro` to `.ts`; use `tokens.css` vars)
- [x] Fix `.html.md` / `.html.txt` links in `SiteFooter.astro` (strip `.html` for `build.format: "file"`)
- [x] Skip `admin.html`, `404.html`, `thank-you.html` in `scripts/generate-ai-content.mjs`
- [x] Guard `ChildCare` JSON-LD vs placeholder `ofstedUrn` (`"add later"`) + invalid `ofstedRecordUrl` (`"https://www.add later.com"`) in `buildBusinessSchema.ts`
- [x] Remove stray `,` in `<svg class="icon">` in `src/components/icons/Icon.astro`
- [x] Add space in footer copyright (`© 2026 Little Wise Kids. All rights reserved.`)
- [x] Add `robots: "noindex, nofollow"` to `/thank-you` + `/404`, add `<h1>` to `/thank-you`
- [x] Fix `#contact-child-name` `autocomplete="off"` + Privacy link (`/policies-procedures`) in `contact.astro`
- [x] Reuse `DOCUMENTS_MAILTO` & `DOCUMENTS_EMAIL` in `welcome-pack.astro`
- [x] Fix trailing slashes in `rss.xml.ts` (`trailingSlash: false`) + add 301s in `public/_redirects`
- [x] Update `public/llms.txt`: add `/fees-funding`, `/welcome-pack`, `/policies-procedures`, `/blog`, UK `"programmes"`
- [x] Keyboard a11y: desktop dropdown `:focus-within` + `aria-expanded`, `PoliciesExplorer` roving `tabindex` + Arrow/Home/End, Copy Email live-region
- [x] Clear 7 `npx astro check` hints + remove `<!--TODO: scroll to the form-->` in `FaqSection.astro`
- [x] Verified: `npx astro check` (0/0/0), `npm run test:security` (10/10), `npm run check:architecture` (pass), `npm run build` (pass)

---

## Phase 2 — Repo Cleanup, Performance & IA Refactor (MOSTLY DONE)

- [x] Move internal drafts `public/assets/documents/websitecontent/` (31 MB: `About Us.pdf`, `OUTINGS POLICY.docx`, `Screen-Free Beginnings by Little Wise Kids .pdf`, `Website content Pawel .docx`) → `assets/content/websitecontent/`
- [x] Slim `src/pages/parents-information.astro` into hub → `/fees-funding`, `/welcome-pack`, `/policies-procedures` (keep Starting School, Partnership & Settling In, `#welcome-pack`, `#fees-funding`, `#policies`)
- [x] Remove duplicate `getPolicyDocuments()` / `getWelcomePackDocuments()` fetches in `src/pages/parents-information.astro`
- [ ] Compress `public/assets/documents/welcomepack/parents-guide-starting-lwk.pdf` (14.6 MB → ~1–2 MB), rebuild `little-wise-kids-welcome-pack.zip` (21.5 MB), update `fileSizeBytes` / `WELCOME_PACK_ZIP_SIZE` in `src/data/welcomePack.ts` *(needs Preview/Adobe/Ghostscript; `gs` absent)*
- [x] Serve `/index.md` + `/index.txt` (static `prerender = true` on `src/pages/index.astro`, verified 200)
- [x] Update `public/auth.md` (note static site, no OAuth/agent APIs)
- [x] Trim meta descriptions: `/policies-procedures` (139 chars), `/welcome-pack` (142 chars) ≤155
- [x] Standardise external `rel="noopener noreferrer"` (0 `rel="noreferrer"` in `src/`)
- [x] Clarify `"UKHSA guidance · Published April 2022"` on *Should I Keep My Child Off School?* (`src/data/policies.ts` + `PoliciesExplorer.astro`)
- [x] Verified: `npx astro check` (106 files, 0/0/0), `npm run test:security` (10/10), `npm run check:architecture` (pass), `npm run build` (pass)

---

## Phase 3 — Sanity CMS Content Updates (MOSTLY DONE via API)

- [ ] **Business Details**:
  - [ ] Enter verified **Ofsted URN** `2821197` + URL `https://reports.ofsted.gov.uk/provider/54/2821197` in `/admin` *(fallback already live in `buildBusinessSchema.ts`)*
  - [ ] Confirm **opening hours**: `7:30am – 5:30pm` (Admissions/Handbook) vs `7:30am – 6:00pm` (Sanity/`/hours-nutrition`)
  - [ ] Confirm **sessions**: full-day min 9h (Registration Form) vs `Mon–Thu 7:30am–11:30am` (Admissions) vs `7:30am–1:00pm` (`/hours-nutrition`)
  - [ ] Confirm **age range**: `0–4` (home meta) vs `6 months – 5 years` (Admissions) vs `9 months – 5 years` (Handbook)
  - [ ] Confirm primary phone (`07456 326 016` Handbook vs `07940 272 844` Registration Form)
- [x] **Parents Page (Fees & Funding)**: 5 `"[Editable]"` rows replaced with PDF facts (`£12.00/hour`, min 9h/day, stretched 51-week funding, no consumables/top-ups, deposits £250–£400, £1/min late collection, £10/day + 10% late fee)
- [x] **Policy Documents**:
  - [x] Delete `policy title 1 test`
  - [x] Populate 6 stubs (**GDPR / Privacy Policy** ICO `ZB584472`, **Safeguarding Policy** DSL Lukeba Fernando, **Complaints Policy** 24h/28d/3yr + Ofsted `0300 123 4666`, **Health and Safety Policy**, **Partnership Policy**, **Settling-In Process Policy**)
- [ ] **Gallery Photos (`/our-gallery`)**:
  - [x] Delete test screenshot (`alt="test desc"`)
  - [ ] Upload consented nursery photos + UK English `altText`
- [x] **Blog Posts (`/blog`)**:
  - [x] Delete 9 old/test articles & drafts (`paw` / `123`)
  - [x] Publish `Welcome to Little Wise Kids` (`welcome-to-little-wise-kids`, `Little Wise Kids Team`, no image) — live in `/blog`, post, `/rss.xml`
- [x] **Homepage & Subpage Copy**:
  - [x] Complete home hero (`"...sit at the heart of every day."`)
  - [x] Add comma `/about-us` H1 (`"Rooted in Curiosity, Rising in Confidence"`)
  - [x] Fix `"createand connect"` → `"create and connect"` + merge broken paragraph on `/multilingual-learning`
  - [ ] Replace kebab-case `altText` on `/`, `/about-us`, `/hours-nutrition`
- [x] **Security**: Revoked `SANITY_API_TOKEN` in Sanity Manage + removed from `.env`

---

## Phase 4 — Final Verification & Launch

- [x] `html-validate` 15 built HTML files (**323 → 8 errors**, 0 warnings; **12/15 pages 0 errors**):
  - `hidden-focusable`: 180 → 0 (`inert` on closed `#mobile-menu`)
  - `tel-non-breaking`: 62 → 0 (`\u00a0` in `formatPhoneDisplay()`)
  - `unique-landmark`: 3 → 0 (`<div>` callouts on `/parents-information`)
  - `no-inline-style`: 62 → 5 (only `SanityImage.astro` CLS aspect-ratio)
  - `prefer-native-element`: 15 → 2 (`about-us.html`, `our-gallery.html` cards)
  - `no-autoplay`: 1 (`about-us.html` video)
- [ ] Run Playwright a11y (`npx playwright install chromium && npm run test:a11y:chromium`)
- [ ] Restart `astro dev` on `http://localhost:4321` (stale Vite SSR cache for `@astrojs_cloudflare_entrypoints_server.js`)
- [ ] Run Lighthouse audit on prod/preview
- [ ] Verify `info@littlewisekids.co.uk`, `documents@littlewisekids.co.uk`, SPF/DKIM/DMARC, Web3Forms + hCaptcha allowlist (`littlewisekids.co.uk`), send test form manually
- [x] Smoke-test prod `workers.dev`: 13 routes 200, `/index.md` + `/index.txt` 200, custom 404, 14 PDFs + ZIP 200, sitemap, RSS, drafts 404, 5/5 external links 200, widgets pass
