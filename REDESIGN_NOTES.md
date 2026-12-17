# Redesign Notes (Phase 1: Brand System & Performance)

## What changed in Phase 1

### A. Brand system
- **Self-hosted brand fonts:** Copied `latin` and `latin-ext` WOFF2 subsets for `Anton` (400), `Archivo` SemiBold Expanded Black Italic (900 italic, `font-stretch: 125%`), `Barlow Condensed` (500/600/700), and `Barlow` (400/500/600) into `public/fonts/`. Declared `@font-face` rules with `font-display: swap` and Google Fonts unicode-ranges in `src/styles/global.css`.
- **Removed Google Fonts & legacy fonts:** Removed `fonts.googleapis.com` / `fonts.gstatic.com` preconnects and stylesheets from `src/layouts/Layout.astro` and `src/pages/fight.astro`. Removed all references to `Inter`, `Bebas Neue`, and `Instrument Serif`. Preloaded `Anton-Regular.latin.woff2` and `Barlow-Regular.latin.woff2` in `src/layouts/Layout.astro`.
- **Tailwind 4 `@theme` palette & tokens:** Replaced the old `#EC4899` pink, gold/yellow clutter, floating star confetti (`.bg-stars`), SVG grain texture, and rounded drop-shadow pills with the Soul Lab Gym Blue + Pink brand kit tokens:
  - Night `#090C12` (`--color-slg-night`)
  - Bone `#EEE8DC` (`--color-slg-bone`)
  - Sky Blue `#6BB6F2` (`--color-slg-sky`)
  - Hot Pink `#FF7AB8` (`--color-slg-pink`)
  - Steel `#8B93A1` (`--color-slg-steel`)
  - Dividers `#2A303B` (`--color-slg-line`) plus supporting surfaces (`#10141C`, `#131824`, `#F5F1E9`, `#12151C`, `#5A6170`, `#B9B3A8`).
  - Removed unused `tailwind.config.cjs` (Tailwind 4 reads tokens from `@theme` in `src/styles/global.css`).
- **WCAG AA contrast (>= 4.5:1):**
  - Top announcement bar uses Sky Blue (`#6BB6F2`) background with Night (`#090C12`) text (8.95:1).
  - Hot Pink (`#FF7AB8`) buttons and CTA sections use Night (`#090C12`) text (8.13:1).
  - Sky Blue (`#6BB6F2`) buttons use Night (`#090C12`) text (8.95:1).
  - Light Paper (`#F5F1E9`) sections use Ink (`#12151C`, 16.21:1) and Ink-muted (`#5A6170`, 5.52:1) text, never low-contrast pastel text on light backgrounds.
  - Fixed a pre-existing bug on `/contact` where the bottom CTA heading was white text on a light background.
- **Logo:** Copied `slg-logo-sky-blue-bone.png` into `src/assets/slg-logo-sky-blue-bone.png` and rendered it with Astro `<Image>` (WebP, explicit `width`/`height`, `alt="Soul Lab Gym"`, never stretched or recoloured) in the top-left of `Nav.astro` and in `Footer.astro`.
- **Design language:** Applied subtle Sky Blue top + Hot Pink bottom radial glows over Night on hero areas (`.slg-hero-glow`), signature kit lock-ups (wide-tracked Barlow Condensed label, headline/wordmark, thick Bone bar, wide-tracked subtitle), flat square geometry (no rounded boxed cards or drop shadows), alternating 6px Hot Pink and Sky Blue vertical bars on timetable rows and list blocks, Steel `|` separators, and `1px #2A303B` dividers. Belt colours on `/grading` and `/kids` were preserved as content.
- **Branded 404 page:** Added `src/pages/404.astro` using `Layout` (`noindex={true}`), `Nav`, and `Footer`, with friendly Australian English copy and buttons to `/`, `/timetable`, and `/book-trial`. Excluded `/404` alongside `/stand-strong` in `astro.config.mjs` sitemap filter.
- **Copy & trial wording:** Standardised trial copy to use `TRIAL_OFFER` (`"1 free trial class"`) from `src/data/trial.ts` and removed em dashes from page and component copy (left `src/data/pricing.ts` and `/fight` form submission `value` strings untouched to obey pricing/form integrity rules).

### B. Performance & asset hygiene
- **Astro build-time image optimisation:** Moved all 124 used content images into `src/assets/photos/` and `src/assets/google-reviews/` and added `src/lib/images.ts` to resolve local images to `ImageMetadata`.
- **Responsive WebP delivery & loading hints:** Converted all content `<img>` tags across every page and shared component to Astro `<Image>` (`format="webp"`, responsive `widths` and `sizes`, explicit dimensions). Hero/LCP images use `loading="eager"` and `fetchpriority="high"`; all below-the-fold images (including `/gallery`, `/about`, `/testimonials`, `/recovery`, `/kids`, `/fight`, `/contact`, `/grading`, `/`) use `loading="lazy"` and `decoding="async"`.
- **Gallery & Recovery lightboxes:** Pre-generated optimised full-size WebP URLs via `getImage()` for both `/gallery` and `/recovery` lightboxes so filters and lightboxes work without keeping raw unoptimised JPEGs in `public/`. Also fixed a pre-existing bug on `/recovery` where `const recoveryPhotos = {recoveryPhotos};` in a non-`define:vars` script prevented the lightbox from opening.
- **Preserved external-URL public assets:** Kept `public/og-image.jpg`, `public/logo.png` (referenced in homepage JSON-LD), `public/favicon.ico`, `public/favicon.svg`, `public/robots.txt`, and `public/photos/batl-kick-crowd.jpg` (referenced as `ogImage` on `/fight` when `POSTER` is `null`).
- **README updated:** Updated `README.md` to reflect Vercel deployment from GitHub and the new brand system.

---

## Files removed and why

### Root handoff clutter & obsolete config (8 files)
- `DEPLOYMENT_HANDOFF.md` — leftover handoff doc
- `DESIGN_OVERHAUL_HANDOFF.md` — leftover handoff doc
- `HANDOFF_SUMMARY.txt` — leftover handoff doc
- `QUICK_START.md` — leftover handoff doc
- `REBRAND_SUMMARY.md` — leftover handoff doc
- `grading-letter-sept-2026.html` — unreferenced standalone HTML file (verified 0 references via grep)
- `deploy.sh` — obsolete VPS rsync script (site deploys on Vercel via GitHub)
- `tailwind.config.cjs` — unused legacy Tailwind v3 config (Tailwind 4 uses `@theme` in `src/styles/global.css`)

### Unused files in `public/` (43 files, verified 0 references in `src/`, `astro.config.mjs`, `vercel.json`, `apps-script/`)
- `public/logos/logo-color-white.jpg`
- `public/logos/logo-neon.jpg`
- `public/logos/logo-transparent.png`
- `public/photos/about/joseph-bow.jpg`
- `public/photos/about/joseph-bw-fight-exchange.jpg`
- `public/photos/about/joseph-chilling-pose.jpg`
- `public/photos/about/joseph-fight-intense.jpg`
- `public/photos/about/joseph-lifestyle-1.jpg`
- `public/photos/about/joseph-lifestyle-2.jpg`
- `public/photos/about/joseph-lifestyle-3.jpg`
- `public/photos/about/joseph-mango-travel.jpg`
- `public/photos/about/joseph-red-blue-staredown.jpg`
- `public/photos/about/joseph-staredown-2.jpg`
- `public/photos/about/joseph-staredown-3.jpg`
- `public/photos/adult-superboy-fighters.jpg`
- `public/photos/adult-woman-shirt.jpg`
- `public/photos/batl-5-poster-full.jpg`
- `public/photos/batl-5-poster.jpg`
- `public/photos/batl4-banner-wide.jpg`
- `public/photos/batl4-banner.jpg`
- `public/photos/batl4-logo-dark.jpg`
- `public/photos/batl4-logo-red.jpg`
- `public/photos/battle-at-the-lab-4-poster.jpg`
- `public/photos/fight-adult-corner.jpg`
- `public/photos/fight-night-event.jpg`
- `public/photos/joseph-gym-wall-bw.jpg`
- `public/photos/kids-coach-teaching-boy.jpg`
- `public/photos/kids-group-coach-thumbsup.jpg`
- `public/photos/kids-large-class-group.jpg`
- `public/photos/kids-sparring-2.mp4`
- `public/photos/kids-sparring.mp4`
- `public/photos/training-female-athlete-pads.jpg`
- `public/photos/training-woman-pad.jpg`
- `public/testimonial-cards/testimonial-01-shannon-mein.png`
- `public/testimonial-cards/testimonial-02-robert-&-eva's-world.png`
- `public/testimonial-cards/testimonial-03-jacob-brown.png`
- `public/testimonial-cards/testimonial-04-tee.png`
- `public/testimonial-cards/testimonial-05-lisa-graham.png`
- `public/testimonial-cards/testimonial-06-jillian.png`
- `public/testimonial-cards/testimonial-07-rebecca-henrich.png`
- `public/testimonial-cards/testimonial-08-nathan-epps.png`
- `public/testimonial-cards/testimonial-09-seraiah-walsh.png`
- `public/testimonial-cards/testimonial-10-gagree-sailor.png`

### Public images moved into `src/assets/` for Astro image optimisation (123 files, verified 0 remaining raw URL references)
- `public/google-reviews/review-1.jpg` through `public/google-reviews/review-10.jpg` (10 files)
- `public/photos/about/joseph-bangtao-training.jpg`
- `public/photos/about/joseph-belts-sunset.jpg`
- `public/photos/about/joseph-bloodied-fight.jpg`
- `public/photos/about/joseph-bw-champion.jpg`
- `public/photos/about/joseph-bw-portrait.jpg`
- `public/photos/about/joseph-bw-squaring-off.jpg`
- `public/photos/about/joseph-cage-clinch.jpg`
- `public/photos/about/joseph-clinch-knees.jpg`
- `public/photos/about/joseph-coaching-watch.jpg`
- `public/photos/about/joseph-courage-cross.jpg`
- `public/photos/about/joseph-courage-fight-1.jpg`
- `public/photos/about/joseph-courage-fight-2.jpg`
- `public/photos/about/joseph-courage-fight-3.jpg`
- `public/photos/about/joseph-courage-sparring.jpg`
- `public/photos/about/joseph-destiny-fight.jpg`
- `public/photos/about/joseph-destiny-title-weighin.jpg`
- `public/photos/about/joseph-flying-knee-pads.jpg`
- `public/photos/about/joseph-flying-knee.jpg`
- `public/photos/about/joseph-grappling-podium.jpg`
- `public/photos/about/joseph-knockout-punch.jpg`
- `public/photos/about/joseph-postfight-team.jpg`
- `public/photos/about/joseph-rain-fight.jpg`
- `public/photos/about/joseph-ringwalk.jpg`
- `public/photos/about/joseph-scholarship.jpg`
- `public/photos/about/joseph-smiling-portrait.jpg`
- `public/photos/about/joseph-soul-lab-shirt-1.jpg`
- `public/photos/about/joseph-soul-lab-shirt-ring.jpg`
- `public/photos/about/joseph-sparring-cage.jpg`
- `public/photos/about/joseph-weighin.jpg`
- `public/photos/about/soul-lab-kids-pads.jpg`
- `public/photos/adult-class-group-poster.jpg`
- `public/photos/adult-class-men-group.jpg`
- `public/photos/adult-class-mixed-group.jpg`
- `public/photos/adult-fight-stance-group.jpg`
- `public/photos/adult-large-class-group.jpg`
- `public/photos/adult-lined-up-class.jpg`
- `public/photos/adult-mixed-class-2.jpg`
- `public/photos/batl-fighter-focus.jpg`
- `public/photos/batl-juniors-hands-raised.jpg`
- `public/photos/batl-kids-hands-raised.jpg`
- `public/photos/batl-respect-hug.jpg`
- `public/photos/batl-teens-high-kick.jpg`
- `public/photos/batl-teep-headgear.jpg`
- `public/photos/batl-winner-hand-raised.jpg`
- `public/photos/champions-belts-1.jpg`
- `public/photos/champions-belts-2.jpg`
- `public/photos/champions-belts-3.jpg`
- `public/photos/champions-belts-4.jpg`
- `public/photos/coach-pads.jpg`
- `public/photos/fight-bw-rain-outdoor.jpg`
- `public/photos/fight-high-kick-under-lights.jpg`
- `public/photos/fight-kick-action.jpg`
- `public/photos/fight-kick-soul-lab-shorts.jpg`
- `public/photos/fight-mongkol-pre-ceremony.jpg`
- `public/photos/fight-punch-exchange.jpg`
- `public/photos/fight-ring-sparring-action.jpg`
- `public/photos/fight-ringside-corner-talk.jpg`
- `public/photos/fight-teens-adults-sparring.jpg`
- `public/photos/grading-shirt-2026.jpg`
- `public/photos/gym-wide-shot.jpg`
- `public/photos/joseph-gym-wall-colour.jpg`
- `public/photos/joseph-kids-hero.jpg`
- `public/photos/joseph-ring-portrait.jpg`
- `public/photos/kids-boy-raising-glove.jpg`
- `public/photos/kids-boys-sitting.jpg`
- `public/photos/kids-class-group-photo.jpg`
- `public/photos/kids-coach-thumbsup.jpg`
- `public/photos/kids-girl-guard-pose.jpg`
- `public/photos/kids-girl-hitting-pads.jpg`
- `public/photos/kids-guard-pose-group.jpg`
- `public/photos/kids-junior-fighters.jpg`
- `public/photos/kids-sitting-group.jpg`
- `public/photos/kids-sparring-action.jpg`
- `public/photos/kids-standing-line.jpg`
- `public/photos/kids-teens-belts-group.jpg`
- `public/photos/kids-with-coach.jpg`
- `public/photos/kids-young-girl-smile.jpg`
- `public/photos/pad-work-sparring.jpg`
- `public/photos/pricing-adults.jpg`
- `public/photos/pricing-fifo.jpg`
- `public/photos/pricing-kids.jpg`
- `public/photos/recovery/ice-bath-buddha-calm.jpg`
- `public/photos/recovery/ice-bath-buddha-left.jpg`
- `public/photos/recovery/ice-bath-buddha-outdoor.jpg`
- `public/photos/recovery/ice-bath-buddha-side.jpg`
- `public/photos/recovery/ice-bath-buddha-tilted.jpg`
- `public/photos/recovery/ice-bath-buddha-wide.jpg`
- `public/photos/recovery/ice-bath-close-up.jpg`
- `public/photos/recovery/ice-bath-exterior.jpg`
- `public/photos/recovery/ice-bath-with-buddha.jpg`
- `public/photos/recovery/ice-bath.jpg`
- `public/photos/recovery/recovery-shelf-green-hat.jpg`
- `public/photos/recovery/recovery-shelf-sauna-hat.jpg`
- `public/photos/recovery/sauna-and-icebath.jpg`
- `public/photos/recovery/sauna-exterior.jpg`
- `public/photos/recovery/sauna-heater-detail.jpg`
- `public/photos/recovery/sauna-heater-rocks.jpg`
- `public/photos/recovery/sauna-interior-rocks.jpg`
- `public/photos/recovery/sauna-interior.jpg`
- `public/photos/soul-lab-logo-pink.jpg`
- `public/photos/team-adult-class-belts.jpg`
- `public/photos/team-photo-2.jpg`
- `public/photos/team-photo-3.jpg`
- `public/photos/team-photo.jpg`
- `public/photos/team-post-fight-medals.jpg`
- `public/photos/team-post-win-trophy.jpg`
- `public/photos/team-two-fighters-laughing.jpg`
- `public/photos/team-woman-soul-lab-shirt.jpg`
- `public/photos/timetable-info.jpg`
- `public/photos/training-moody-solo.jpg`
- `public/photos/training-skipping-rope.jpg`
- `public/photos/training-sparring-dramatic.jpg`
- `public/photos/training-women-pad-work.jpg`

---

## Items to note / check in Phase 2

1. **Gallery info graphics (`pricing-adults.jpg`, `pricing-kids.jpg`, `pricing-fifo.jpg`, `timetable-info.jpg`, `soul-lab-logo-pink.jpg`):** These older pink-brand promo graphics are still shown in the `Info` and `Brand` categories of `/gallery` because Phase 1 kept all existing gallery entries. Consider reviewing or retiring them in Phase 2 once new Blue + Pink kit graphics replace them.
2. **`src/data/pricing.ts` line 75 em dash:** Kept untouched to respect the hard rule not to edit `src/data/pricing.ts`.
3. **`/fight` form submission `value` strings:** Kept `value="D class — Exhibition"`, `value="C class — Amateur fight"`, `value="0 — First fight"`, and the `fbq` `content_name` string untouched so Google Sheets / Apps Script rows and Meta Pixel reporting stay 100% consistent with past events.
4. **`/recovery` YouTube embed:** The embedded YouTube video (`0-iS-bgq5c4`) is titled "Stop Destroying Your Legs: 3 Essential Muay Thai Defences - Soul Lab Gym" (kept as-is from the existing site; may want to swap for a dedicated recovery clip in Phase 2 if one is available).
5. **Favicon:** Kept existing `public/favicon.svg` and `public/favicon.ico` untouched.
6. **`public/photos/batl-kick-crowd.jpg`:** Kept in `public/` specifically because `/fight` uses it as the default `ogImage` (`https://soullabgym.com/photos/batl-kick-crowd.jpg`) when `POSTER` is `null`. Also copied into `src/assets/photos/batl-kick-crowd.jpg` for optimised on-page `<Image>` rendering.


---

# Phase 2: Conversion, Polish & Testing

## What changed in Phase 2

### A. Conversion, clarity & accessibility
- **Header navigation (`src/components/Nav.astro`):**
  - Replaced buried dropdowns with clear top-level links (`Timetable`, `Kids`, `Prices`, `Recovery`, `Fight Night`, `About`, `Contact`), a subtle `Login` link (`https://slg.gymdesk.com/login`), and one strong primary Hot Pink `Free Trial →` button linking directly to `https://soullabgymoffer.com/offer`.
  - Kept the top announcement bar using `TRIAL_OFFER` (`1 free trial class`) with a fixed `h-9` height and preloaded `BarlowCondensed-SemiBold.latin.woff2` in `src/layouts/Layout.astro` to eliminate font-swap layout shift (CLS dropped from ~0.32 to <=0.004).
  - Upgraded the mobile menu to an accessible absolute-positioned drawer (`aria-expanded`, `aria-controls`, `Escape`-to-close with focus return, 0px layout shift on open/close), plus a keyboard skip-to-content link (`.skip-link`).
- **Homepage (`src/pages/index.astro`):**
  - Rebuilt the hero around the Soul Lab Gym brand lock-up: `Soul Lab Gym · West End, Townsville` label, single Archivo Expanded Black Italic `SOUL LAB` wordmark + thick Bone bar, big Anton `<h1>` ("Muay Thai & Boxing in West End, Townsville"), short supporting sentence reusing existing copy, primary CTA `"Book your 1 free trial class"` (`TRIAL_OFFER` -> `https://soullabgymoffer.com/offer`), and secondary CTA to `/timetable`.
  - Added a 5-row quick-links strip directly below the hero (`01 Timetable`, `02 Kids & Teens`, `03 Prices`, `04 Recovery`, `05 Location`) styled after the brand kit's alternating Hot Pink / Sky Blue vertical-bar list rows so first-time visitors can find core info within seconds.
  - Made the What's On strip responsive (`flex-col sm:flex-row`) with a full-width layout and blurb when one upcoming event (`Battle at the Lab 6`) is active.
  - Preserved all existing programs, `FeatureBlock` sections, Meet the Coach, existing reviews (Tee, Mel J., Sam B.), Location block (address, phone, email, Google Maps embed), and LocalBusiness JSON-LD.
- **Page endings, footer & accessibility across all 14 pages:**
  - Wrapped every page's primary content in `<main id="main-content">`.
  - Added restyled `<TrialCta />` (using `TRIAL_OFFER` and linking to `https://soullabgymoffer.com/offer`, `/timetable`, `/contact`, and `pt.soullabgym.com`) to `/gallery`, `/grading`, `/recovery`, and `/fight` so every gym page ends with a clear next step.
  - Wrapped custom classes in `src/styles/global.css` inside `@layer components` so Tailwind v4 utility classes (`text-slg-ink-muted` on light Paper sections, `hidden`, colour utilities) always take precedence cleanly, restoring AA contrast on light surfaces.
  - Updated `src/components/Footer.astro` column headings to `<h2>` (preventing heading-level skips on pages without `<h2>`), underlined the inline `soullabgym.com` link (fixing Lighthouse `link-in-text-block`), and kept logo, address, phone, email, socials, quick links, and trial CTA all at WCAG AA/AAA contrast.
  - Fixed `Schedule.astro` column header alignment (`Time`, `Class`, `Level`, `Trial`) and `.sl-book` `aria-label` (`Book trial for ...`) to prevent `label-content-name-mismatch`.
  - Fixed `/gallery` button semantics (replaced `<h2>` inside `<button>` with `<span>`, marked hover overlay `aria-hidden="true"`, toggled `flex`/`hidden` cleanly on lightbox open/close).
  - Added `Get Directions` and `View Timetable` action buttons to `/contact`.

---

## B. Testing & Verification Results

All test scripts, Lighthouse JSON reports, and screenshots were written outside the repository in `~/slg-redesign-out/` so the repo stays clean.

### Automated checks
- **`npm run build`:** Passes clean (14 static routes built: 13 pages + `404.html`, 523 cached WebP image variants, `sitemap-index.xml` + `sitemap-0.xml`).
- **Route, link & asset integrity (`~/slg-redesign-out/verify-dist.mjs`):**
  - All 14 HTML files exist and render non-empty markup.
  - Every internal `href`, `src`, `srcset`, font preload, and CSS `url('/...')` across `dist/` resolves to a file in `dist/` (0 broken internal links or assets).
  - All 92 trial offer links point to the exact URL `https://soullabgymoffer.com/offer`.
  - All `pt.soullabgym.com`, `slg.gymdesk.com`, Gymdesk widget attributes/scripts, Google Analytics (`G-N95Q3GMLXH`), Microsoft Clarity (`x6ws77hcwr`), Vercel Analytics, `/fight` form logic/Apps Script URL, and `vercel.json` redirects/headers are intact.
- **SEO checks in `dist/`:**
  - Every page has `<link rel="canonical">`, `og:url`, absolute `og:image`, `twitter:card`, and `twitter:image`.
  - Homepage includes valid LocalBusiness (`ExerciseGym`, `SportsActivityLocation`) JSON-LD.
  - `dist/robots.txt`, `dist/og-image.jpg`, `dist/logo.png`, `dist/favicon.svg` are present.
  - `dist/sitemap-0.xml` contains the 12 public routes (`/`, `/about/`, `/book-trial/`, `/contact/`, `/fight/`, `/gallery/`, `/grading/`, `/kids/`, `/prices/`, `/recovery/`, `/testimonials/`, `/timetable/`) and excludes `/stand-strong` and `/404`.
  - `dist/404.html` sets `<meta name="robots" content="noindex, nofollow">`.
- **Fonts & copy checks in `dist/`:**
  - Zero occurrences of `Inter`, `Bebas Neue`, `Instrument Serif`, `fonts.googleapis.com`, or `fonts.gstatic.com` across all built HTML/CSS/JS files.
  - Zero em dashes introduced in new copy (the only 5 `—` characters in `dist/` are the untouched `src/data/pricing.ts` line 75 and untouched `/fight` form submission `value` and Meta Pixel strings).
- **Pricing & `$` integrity check:**
  - `git diff -- src/data/pricing.ts` is completely empty.
  - Audited every `$` line in `git diff -- src/`: zero prices or offers changed (`$45` grading fee, `$50` / `$40` private training, `$10`/`$20`/`$40` BATL tickets, and all `pricing.ts` figures are unchanged).
- **Interactive DOM & mobile layout tests (`~/slg-redesign-out/test-and-capture.mjs` in headless Chrome):**
  - `/gallery`: 77 items loaded; clicking `Kids` filters to 11 items with `aria-pressed="true"`; clicking a photo opens `#lightbox` with optimised `.webp` image and title; Next/Prev buttons cycle correctly; `Escape` closes lightbox; clicking `All` restores all 77 items.
  - Mobile menu (390px): toggles `aria-expanded` cleanly, closes on `Escape`, and causes **0px layout shift** on `#main-content`.
  - All 14 routes loaded at 390px with <=2px horizontal overflow and 0 uncaught JS errors.

### Lighthouse (Mobile) Before vs After

Compared against the baseline reports in `~/slg-redesign-inputs/slg-site-review/lh/*.json`. New reports saved to `~/slg-redesign-out/lh/{home,gallery,book-trial}.json` against `astro preview`.

| Page | Metric | Before (Old Site) | After (Redesign) | Delta |
|---|---|---:|---:|---:|
| **`/` (Home)** | Performance | 71 | **100** | +29 |
| | Accessibility | 96 | **100** | +4 |
| | Best Practices | 79 | 73* | -6 |
| | SEO | 100 | **100** | 0 |
| | LCP / CLS / Transfer | 5.0s / 0 / 1,235 KiB | **1.9s / 0.004 / 606 KiB** | -3.1s / -51% bytes |
| **`/gallery`** | Performance | 63 | **100** | +37 |
| | Accessibility | 94 | **100** | +6 |
| | Best Practices | 75 | 73* | -2 |
| | SEO | 100 | **100** | 0 |
| | LCP / CLS / Transfer | 7.2s / 0 / 12,441 KiB | **1.9s / 0.001 / 600 KiB** | -5.3s / -95% bytes |
| **`/book-trial`** | Performance | 70 | **100** | +30 |
| | Accessibility | 91 | **96**† | +5 |
| | Best Practices | 79 | 54* | -25 |
| | SEO | 100 | **100** | 0 |
| | LCP / CLS / Transfer | 4.8s / 0 / 1,228 KiB | **0.8s / 0.001 / 449 KiB** | -4.0s / -63% bytes |

*\*Best Practices note:* Local `astro preview` runs over `http://127.0.0.1:4321` (flagging `is-on-https` on `/book-trial` where Gymdesk loads external assets) and does not mount Vercel's `/_vercel/insights/script.js` endpoint (producing a localhost-only 404 console error that resolves to 200 on Vercel production). Third-party cookies come from Google Analytics and Microsoft Clarity, which are preserved by requirement. On `/book-trial`, the third-party Gymdesk widget also requests a stylesheet at `https://gymdesk.test/...` internally.
*†`/book-trial` Accessibility note:* The only remaining audit is `frame-title` on the third-party Gymdesk schedule iframe, which was kept untouched per the hard rules.

### Screenshots
Full-page screenshots saved outside the repo in `~/slg-redesign-out/`:
- `~/slg-redesign-out/home-desktop.png` (1440px wide)
- `~/slg-redesign-out/home-mobile.png` (390px wide)
- `~/slg-redesign-out/timetable-desktop.png` (1440px wide)
