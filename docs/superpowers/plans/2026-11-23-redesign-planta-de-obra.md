# Redesign "Planta de obra" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the Lima Innovations site in the approved "Planta de obra" visual system, fixing broken fonts, fake form submission, mobile navigation, empty service pages and orphan project pages, while keeping (shorter, lighter) scroll videos.

**Architecture:** Design tokens live in `globals.css` (`@theme`). Small presentational primitives (`DimensionLine`, `SectionHeader`, `Stamp`, button classes) are shared by every section. One `useScrollVideo` hook drives the hero, service and project scroll videos with deferred loading and a reduced-motion fallback. One `QuoteForm` replaces both existing forms. Home is composed of focused section components.

**Tech Stack:** Next.js 16.3.8 (static export), React 19, Tailwind CSS v4, lucide-react, maplibre-gl, ffmpeg (asset generation only).

**Spec:** `docs/superpowers/specs/2026-11-23-redesign-planta-de-obra-design.md`

## Global Constraints

- Never modify, replace or re-encode any image file under `public/` (only choose placement and `object-position`).
- `output: "export"` stays; no server routes, no runtime server code.
- Read the relevant guide under `node_modules/next/dist/docs/` before using a Next API.
- Colors only through tokens: Floresta `#1F302B`, Pinheiro `#2E4A40`, Cedro `#A45A2A`, Cedro escuro `#8B4A20`, Neve `#F3F4F1`, Papel `#FFFFFF`, Tinta `#18211E`, Granito `#5B625E`, Linha `#D3D7D1`.
- Single font family Archivo (`next/font/google`, `axes: ["wdth"]`); headings `font-stretch: 75%`, weight 700–800, sentence case; body 17px / 1.6.
- No tracked-out all-caps labels, no monospace labels, no glass pills, no blurred glow blobs, no `transition-all`, no fade-up on sections.
- Phone everywhere: display `(970) 775-1830`, href `tel:+19707751830`.
- Never fabricate testimonials, stats, warranties, timelines or certifications.
- Copy stays in English (US audience), active voice, sentence case.
- Respect `prefers-reduced-motion`; visible `:focus-visible` ring in Cedro; touch targets ≥ 44px.
- No test runner exists in the project. Verification per task = `npx tsc --noEmit` + `npm run lint` + `npm run build` + the browser checks listed in the task (dev server `lima-dev`, port 3001).

## Review Focus

1. Scroll video never loads or loads slowly (bad network) → poster stays visible, headline/CTAs/nav usable, no spinner forever. Check in Task 4 by blocking the `.mp4` request.
2. `prefers-reduced-motion: reduce` → hero is a static 100vh poster, service steps render as a list, no scrub. Check in Task 4 and Task 8 with emulated reduced motion.
3. Quote form with no `NEXT_PUBLIC_WEB3FORMS_KEY` → opens prefilled `mailto:`, never shows a fake "thank you". Web3Forms network failure → inline error with phone number. Check in Task 7.
4. 375px wide phone → no horizontal scroll on any page, menu button reachable at scroll position 0. Check in Task 11.
5. Deep links `/#quote`, `/#work`, `/#service-area` from service/project pages land with the section heading visible below the fixed header. Check in Task 11.

---

### Task 1: Foundations — tokens, font, layout, content cleanup, dead code

**Files:**
- Modify: `src/app/globals.css` (replace entirely)
- Modify: `src/app/layout.tsx`
- Modify: `src/data/content.ts`
- Delete: `src/components/ArrowRevealButton.tsx`, `src/components/LiquidGlassButton.tsx`, `src/components/FacadeComparison.tsx`, `src/components/ScrollCinemaTransformation.tsx`

**Interfaces:**
- Produces: Tailwind color utilities `bg-forest`, `bg-pine`, `bg-cedar`, `bg-cedar-dark`, `bg-snow`, `bg-paper`, `text-ink`, `text-granite`, `border-line` (and `text-*`/`border-*` variants); utility class `font-display` (Archivo, `font-stretch: 75%`, weight 750, `letter-spacing: -0.01em`, `text-wrap: balance`); CSS var `--header-h: 72px`; `html { scroll-padding-top: var(--header-h) }`.
- Produces in `content.ts`: `LIMA_CONFIG.company.phone = "(970) 775-1830"`; `ProjectItem` without `area`, `timeline`, `budgetStatus`; `RECENT_JOBS: RecentJob[]` where `RecentJob = { id: number; src: string; alt: string; title: string; location: string; service: "windows" | "doors" | "siding" | "decks" }` built from the 12 items now in `ALL_PROJECT_GALLERY_IMAGES` (`ALL_PROJECT_GALLERY_IMAGES` removed; `SERVICE_GALLERY_IMAGES` kept). `PROCESS_STEPS: { title: string; body: string }[]` with the 4 steps from the spec.

- [ ] **Step 1:** Write `globals.css`: `@import "tailwindcss";`, `@theme` block with the 9 colors (names: forest, pine, cedar, cedar-dark, snow, paper, ink, granite, line) and `--font-sans: var(--font-archivo), system-ui, sans-serif`; base styles (body bg snow, text ink, 17px/1.6; `:focus-visible { outline: 2px solid var(--color-cedar); outline-offset: 3px }`; reduced-motion rule that zeroes transition/animation durations); `.font-display` utility; skip-link styles. Remove `.btn-fly` and `.no-scrollbar` (re-add `.no-scrollbar` only if Task 3 tabs need it).
- [ ] **Step 2:** In `layout.tsx` load `Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" })`; drop Inter/Manrope; add `export const viewport: Viewport = { themeColor: "#1F302B" }`; add skip link `<a href="#main" className="skip-link">Skip to content</a>`; `<main id="main">`; render JSON-LD `HomeAndConstructionBusiness` (name `Lima Innovations LLC`, telephone `+1-970-775-1830`, email, address locality `Loveland`, region `CO`, country `US`, `areaServed` = the 6 cities) escaped with `.replace(/</g, "\\u003c")` per `node_modules/next/dist/docs/01-app/02-guides/json-ld.md`. Metadata description rewritten in plain copy.
- [ ] **Step 3:** In `content.ts`: phone format; remove `area`, `timeline`, `budgetStatus` fields and their values; remove features "Lifetime structural warranty" and the "30-year manufacturer warranty" sentence; replace `ALL_PROJECT_GALLERY_IMAGES` with `RECENT_JOBS` (assign `service`: house5→siding, door-1→doors, house2-1→siding, house7→siding, door-2→doors, house3-1→windows, house2-3→siding, house4-1→siding, windows→windows, house6-1→siding, house2-2→siding, house6-2→siding); add `PROCESS_STEPS`:
  1. "Call or request a quote" — "Tell us what you want to change. We reply within one business day."
  2. "On-site measure and written quote" — "We visit, measure, talk through options and leave you a clear written quote."
  3. "Installation" — "Our crew installs, keeps the site tidy and keeps you posted as work moves."
  4. "Final walkthrough" — "We walk the finished work with you and fix anything that isn't right."
  Update `ServiceDetailExperience.tsx` import of `ALL_PROJECT_GALLERY_IMAGES` to fall back to `[]` (file is rewritten in Task 8).
- [ ] **Step 4:** Delete the 4 dead components.
- [ ] **Step 5:** Verify: `npx tsc --noEmit` → no errors; `npm run build` → success; in browser `getComputedStyle(document.body).fontFamily` starts with Archivo's generated family name.
- [ ] **Step 6:** Commit `refactor: design tokens, Archivo font, content cleanup, remove dead code`.

### Task 2: Shared primitives

**Files:**
- Create: `src/components/ui/DimensionLine.tsx`, `src/components/ui/SectionHeader.tsx`, `src/components/ui/Stamp.tsx`
- Create: `src/lib/ui.ts`

**Interfaces:**
- Produces: `DimensionLine({ label, tone = "dark", className }: { label: string; tone?: "dark" | "light"; className?: string })` — horizontal hairline with 10px vertical end ticks, label centered on a background-matching chip, `aria-hidden` line, label readable by screen readers.
- Produces: `SectionHeader({ id, title, intro, measure, tone }: { id?: string; title: string; intro?: string; measure: string; tone?: "dark" | "light" })` — left-aligned `h2.font-display` (clamp 34→54px), optional intro (max 60ch, granite), `DimensionLine` with `measure` beneath spanning the container.
- Produces: `Stamp({ lines }: { lines: string[] })` — 2px-bordered rectangle, condensed bold lines, slight rotation `-2deg` (0 under reduced motion not needed: static).
- Produces in `src/lib/ui.ts`: `button(variant: "primary" | "secondary" | "ghost-light", size?: "md" | "lg"): string` returning class strings (2px radius, min-h 44px, explicit `transition-[background-color,color,border-color]`); `container = "mx-auto w-full max-w-[1280px] px-5 sm:px-8"`; `formatPhone` not needed (phone stored formatted).

- [ ] **Step 1:** Implement the three components and `ui.ts`.
- [ ] **Step 2:** Verify: `npx tsc --noEmit` and `npm run lint` clean.
- [ ] **Step 3:** Commit `feat: shared drawing primitives (dimension line, section header, stamp, buttons)`.

### Task 3: Unified Navbar

**Files:**
- Modify: `src/components/Navbar.tsx` (rewrite)

**Interfaces:**
- Consumes: `button()`, `container` from `src/lib/ui.ts`; `LIMA_CONFIG.services`.
- Produces: `Navbar()` rendered by layout on every route. On `/` it is transparent with white text while `window.scrollY < heroEnd` where `heroEnd = document.getElementById("hero")?.offsetHeight - 80` (fallback 40), then solid paper. Other routes: always solid. On `/services/*` it renders a second row `ServiceTabs` (links to the 4 services, active has `aria-current="page"`).
- Desktop items: Services (disclosure button with `aria-expanded`, opens on click and hover, closes on Escape/outside click), Work `/#work`, Process `/#process`, Service area `/#service-area`, phone link, primary button "Get a free quote" `/#quote`.
- Mobile (<1024px): logo, phone icon button (`aria-label="Call (970) 775-1830"`), menu button (`aria-expanded`, `aria-controls`) — always visible from scroll 0. Drawer: full-height paper sheet, `overscroll-behavior: contain`, body scroll locked, closes on route change, Escape, link click.
- Keep the existing smooth-anchor handler behavior (hash links on `/`), but rely on `scroll-padding-top` instead of manual offsets.

- [ ] **Step 1:** Rewrite `Navbar.tsx` per interfaces; remove the `return null` for `/services/*`.
- [ ] **Step 2:** Verify in browser: at 375px on `/` scroll 0 the menu button is visible and opens the drawer; Escape closes it; on `/services/doors` the Doors tab has `aria-current`.
- [ ] **Step 3:** Commit `feat: unified responsive navbar with service tabs`.

### Task 4: Scroll video engine + mobile video variants

**Files:**
- Create: `src/lib/useScrollVideo.ts`
- Create (assets, generated): `public/assets/videos/mobile/hero-720.mp4`, `windows-720.mp4`, `doors-720.mp4`, `decks-720.mp4`, `siding-720.mp4`
- Modify: `src/data/content.ts` (add `mobileVideoUrl?: string` to `ServiceItem` and `ProjectItem`, fill for the 4 services and the siding project)

**Interfaces:**
- Produces: `useScrollVideo(opts: { containerRef: RefObject<HTMLElement | null>; videoRef: RefObject<HTMLVideoElement | null>; src: string; mobileSrc?: string }): { progress: number; ready: boolean; reducedMotion: boolean }`.
  - `reducedMotion` from `matchMedia("(prefers-reduced-motion: reduce)")`; when true: never sets `video.src`, `progress` stays 0, `ready` false.
  - Picks `mobileSrc` when `matchMedia("(max-width: 767px)")` matches.
  - Sets `video.src` only after `window` `load` + `requestIdleCallback` (fallback `setTimeout(…, 300)`); `preload="auto"` set at that moment.
  - Progress = clamp(−rect.top / (container.offsetHeight − innerHeight)); rAF-throttled; seeks with the existing lock-free approach (skip if |Δ| < 0.01s, clamp to `[0.001, duration − 0.05]`).
  - `ready` = true on `loadeddata`; no fallback timer flipping ready without data.
  - Cleans up listeners; re-runs when `src` changes.

- [ ] **Step 1:** Generate mobile variants (all-intra so scrubbing stays smooth), from repo root:
  ```bash
  mkdir -p public/assets/videos/mobile
  for pair in "hero-scroll-keyint:hero" "windows-install-scroll-v3:windows" "doors-scroll-keyint:doors" "decks-scroll-keyint:decks"; do
    src=${pair%%:*}; dst=${pair##*:}
    ffmpeg -y -i public/assets/videos/$src.mp4 -an -vf scale=-2:720 -c:v libx264 -preset slow -crf 28 -g 1 -keyint_min 1 -pix_fmt yuv420p -movflags +faststart public/assets/videos/mobile/$dst-720.mp4
  done
  ffmpeg -y -i public/videos/facade-renovation.mp4 -an -vf scale=-2:720,fps=24 -c:v libx264 -preset slow -crf 28 -g 1 -keyint_min 1 -pix_fmt yuv420p -movflags +faststart public/assets/videos/mobile/siding-720.mp4
  ```
  Expected: each output < 40% of its source size (`ls -la public/assets/videos/mobile`).
- [ ] **Step 2:** Implement `useScrollVideo`.
- [ ] **Step 3:** Add `mobileVideoUrl` to content.
- [ ] **Step 4:** Verify: `npx tsc --noEmit` clean.
- [ ] **Step 5:** Commit `feat: deferred scroll-video hook and 720p mobile variants`.

### Task 5: Hero

**Files:**
- Modify: `src/components/HeroSection.tsx` (rewrite)

**Interfaces:**
- Consumes: `useScrollVideo`, `button()`, `container`.
- Produces: `<section id="hero">` with container height `h-[260vh]` (reduced motion: `h-[100svh]`), sticky `h-[100svh]` frame. Poster `/assets/videos/hero-scroll-poster.jpg` via `next/image` `priority fill`, hidden once `ready`. Video `muted playsInline aria-hidden`. Overlay: single bottom-to-top Floresta gradient for legibility (no left vignette stack).
- Copy: h1 `font-display` clamp 40→72px "Windows, doors, siding and decks built for Colorado weather."; sub "Lima Innovations is a Loveland-based exterior contractor serving Northern Colorado. Free on-site estimates."; buttons "Get a free quote" (`/#quote`, primary) and "Call (970) 775-1830" (`tel:`, ghost-light).
- Progress cota: full-width `DimensionLine`-style bar at bottom of the frame with a cedar fill `scaleX(progress)` (transform-origin left) and 4 stage ticks at 0/25/50/75% labelled "Weather wrap", "Siding", "Deck and trim", "Finished"; active label = stage containing `progress`; labels hidden < 640px except the active one; `aria-hidden` (decorative). Hidden when `reducedMotion`.
- Remove the duplicate in-hero header and the "scroll" mouse indicator.

- [ ] **Step 1:** Rewrite `HeroSection.tsx`.
- [ ] **Step 2:** Verify in browser (desktop and 375px): headline readable over poster; scrolling 0→~1300px advances video and cota; with the `.mp4` request blocked the poster and CTAs remain; with emulated reduced motion the hero is one screen tall and static.
- [ ] **Step 3:** Commit `feat: shorter hero with build-stage dimension line`.

### Task 6: Home sections

**Files:**
- Create: `src/components/home/TrustStrip.tsx`, `src/components/home/ServicesSection.tsx`, `src/components/home/RecentJobs.tsx`, `src/components/home/FeaturedProjects.tsx`, `src/components/home/ProcessSection.tsx`
- Modify: `src/components/ServiceAreaMap.tsx` (restyle), `src/app/page.tsx` (compose)
- Delete: `src/components/ProjectsSection.tsx`, `src/components/ScrollReveal.tsx` (if no remaining imports)

**Interfaces:**
- Consumes: `SectionHeader`, `Stamp`, `button()`, `container`, `LIMA_CONFIG`, `RECENT_JOBS`, `PROCESS_STEPS`.
- `TrustStrip()`: Pinheiro band; `Stamp lines={["Licensed & insured", "Loveland, Colorado"]}`; facts: "Free on-site estimates", "Windows, doors, siding, decks", list of the 6 towns.
- `ServicesSection({ headingLevel?: "h2" | "h1" })` id `services`, measure "4 services": 4 alternating rows (image 7 cols / text 5 cols on ≥1024px, stacked on mobile), each with service name (sentence case, e.g. "Windows"), `shortDesc`, `highlights` list, link "See {name} work and process" → `/services/{id}`. Images: windows `service-windows.jpg`, doors `/images/door-1.jpg`, siding `siding-nova.jpg`, decks `colorado-deck-showcase.jpg`.
- `RecentJobs()` id `work`, measure "12 recent jobs": filter buttons All/Windows/Doors/Siding/Decks (`aria-pressed`), grid 2 cols mobile / 3 cols md / 4 cols lg, images `aspect-[4/5]` `object-cover`, caption title + location below image; measure updates to the filtered count ("5 siding jobs").
- `FeaturedProjects()` measure "8 projects": horizontal list of project cards (image 3:2, title, category, location) linking to `/projects/{slug}`; native horizontal scroll with `scroll-snap`, prev/next buttons ≥ 44px.
- `ProcessSection()` id `process`, measure "4 steps": steps 1–4 joined by a horizontal dimension line on ≥1024px, vertical on mobile.
- `ServiceAreaMap`: remove canvas invert filter (light OSM map), Floresta/Cedro markers, overlay becomes a paper card: selected town, distance from Loveland, button "Request service in {city}" (keeps `lima:select-city` event, scrolls to `#quote`). City list = plain buttons with `aria-pressed`. Loading text "Loading map…". Section header in `page.tsx`: id `service-area`, title "Proudly serving Northern Colorado", measure "6 towns".
- `page.tsx` order: Hero, TrustStrip, ServicesSection, RecentJobs, FeaturedProjects, ProcessSection, service area, `QuoteForm` (Task 7 — until then keep `QuoteSection`).

- [ ] **Step 1:** Build the five section components.
- [ ] **Step 2:** Restyle `ServiceAreaMap`.
- [ ] **Step 3:** Compose `page.tsx`; delete `ProjectsSection.tsx` and `ScrollReveal.tsx` once unused (`grep -r ScrollReveal src` empty).
- [ ] **Step 4:** Verify: build passes; browser desktop and 375px screenshots of each section; Recent jobs filter "Doors" shows 2 jobs and measure "2 doors jobs".
- [ ] **Step 5:** Commit `feat: home sections — trust, services, recent jobs, projects, process, map`.

### Task 7: Unified QuoteForm with real delivery

**Files:**
- Create: `src/lib/quote.ts`, `src/components/QuoteForm.tsx`
- Modify: `src/app/page.tsx`
- Delete: `src/components/QuoteSection.tsx`, `src/components/CleanServiceQuoteForm.tsx`
- Create: `.env.example` with `NEXT_PUBLIC_WEB3FORMS_KEY=`

**Interfaces:**
- Produces in `quote.ts`: `type QuoteData = { name: string; phone: string; email: string; service: string; city: string; message: string }`; `validateQuote(d: QuoteData): Partial<Record<keyof QuoteData, string>>` (name required; phone required, ≥ 10 digits; email required, contains `@` and `.`; messages say how to fix, e.g. "Enter a phone number with area code"); `buildMailto(d: QuoteData, to: string): string` (subject `Quote request: {service label} in {city}`, body lines `Name:`/`Phone:`/`Email:`/`Service:`/`City:`/`Notes:`, `encodeURIComponent`); `sendQuote(d: QuoteData): Promise<"sent" | "mailto">` — if `process.env.NEXT_PUBLIC_WEB3FORMS_KEY` is empty, sets `window.location.href = buildMailto(...)` and returns `"mailto"`; else POSTs JSON to `https://api.web3forms.com/submit` with `access_key`, `subject`, `from_name: "Lima Innovations website"`, fields, `botcheck`; throws `Error` on non-ok or `success: false`.
- Produces `QuoteForm({ defaultService?: string; tone?: "light" | "dark"; id?: string })` — section `id` default `quote`; left column: heading "Get a free quote", one-paragraph explainer, phone and email links, `Stamp`; right column: form on paper. States: idle / sending (button disabled, spinner, "Sending…") / sent ("Thanks, {name}. We'll call you within one business day.") / mailto ("Your email app should open with your request. If it doesn't, call (970) 775-1830.") / error ("We couldn't send your request. Call (970) 775-1830 or try again."). Status region `aria-live="polite"`. Inputs: `id`+`htmlFor`, `name`, `autoComplete` (name, tel, email, address-level2), `inputMode="tel"` on phone, `spellCheck={false}` on email, errors under fields with `aria-describedby`, focus first invalid field on submit. Hidden honeypot `botcheck`. Listens to `lima:select-city` and fills/highlights city.
- Service select options: windows "Windows", doors "Doors", siding "Siding", decks "Decks", multiple "More than one".

- [ ] **Step 1:** Implement `quote.ts`.
- [ ] **Step 2:** Implement `QuoteForm.tsx`; swap into `page.tsx`; delete old forms; add `.env.example`.
- [ ] **Step 3:** Verify in browser: submit empty → three inline errors, focus on Name; valid submit with no key → navigation to a `mailto:` URL containing the encoded fields (check via `read_network_requests`/`location` intercept, do not actually send email); map "Request service in Windsor" fills City with Windsor.
- [ ] **Step 4:** Commit `feat: single quote form with Web3Forms delivery and mailto fallback`.

### Task 8: Service pages + services index

**Files:**
- Modify: `src/components/ServiceDetailExperience.tsx` (rewrite), `src/app/services/page.tsx` (index), `src/app/services/[serviceId]/page.tsx` (metadata copy only)

**Interfaces:**
- Consumes: `useScrollVideo`, `SectionHeader`, `QuoteForm`, `SERVICE_GALLERY_IMAGES`, `LIMA_CONFIG.projects`, `ServicesSection`.
- `ServiceDetailExperience({ service })`:
  1. Intro block (paper, below navbar): `h1.font-display` service name in sentence case, `categoryTag` as plain subtitle, `fullDesc`, `highlights` list, buttons "Get a free {name} quote" and phone.
  2. Scroll video section `h-[300vh]` (reduced motion: skipped) with the existing 4 step cards restyled as paper cards with Floresta text and a Cedro step number; mobile shows only the active card docked at bottom; progress cota like the hero.
  3. "How we install {name}" — `roadmap` as numbered list (always rendered; this is also the reduced-motion content), measure "4 stages".
  4. Gallery: grid of `SERVICE_GALLERY_IMAGES[id]` (3:2, captions title + location), measure "6 photos".
  5. Related projects: `LIMA_CONFIG.projects.filter(p => p.category === service.id)` cards → `/projects/{slug}`.
  6. `QuoteForm defaultService={service.id}`.
- `/services` page: renders intro h1 "Exterior services" + `ServicesSection headingLevel="h1"`-compatible markup (no redirect).

- [ ] **Step 1:** Rewrite `ServiceDetailExperience.tsx`.
- [ ] **Step 2:** Replace redirect in `services/page.tsx` with the index; update metadata titles to "Windows | Lima Innovations" style (sentence case names).
- [ ] **Step 3:** Verify: all 4 service routes build in `npm run build` output; each has exactly one `h1` (`document.querySelectorAll('h1').length === 1`); reduced motion shows roadmap list and no video section.
- [ ] **Step 4:** Commit `feat: service pages with intro, process, gallery and related projects`.

### Task 9: Project pages

**Files:**
- Modify: `src/components/ProjectDetailExperience.tsx` (rewrite)

**Interfaces:**
- Consumes: `useScrollVideo`, `SectionHeader`, `QuoteForm`, `button()`.
- Layout: breadcrumb links (Home / Work / {title}); `h1.font-display` title, category + location; hero image `project.image` 16:9 (or scroll video `h-[300vh]` when `videoUrl`, poster `videoPoster`, captions shown as a single caption line synced to progress); `longDescription`; "What we installed" from `features`; `scope` shown as a plain fact; gallery grid; links "More {category} work" → `/services/{category}` and "Back to all work" → `/#work`; `QuoteForm defaultService={project.category}`.
- Remove "Interactive Renovation Reel", percentage badge, "Loading Drone Footage" text.

- [ ] **Step 1:** Rewrite component.
- [ ] **Step 2:** Verify: `/projects/complete-siding-and-trim-renovation` (video) and `/projects/patio-multi-slide-glass-doors` (image) render; one h1 each.
- [ ] **Step 3:** Commit `feat: project detail pages in new system`.

### Task 10: Footer

**Files:**
- Modify: `src/components/Footer.tsx`

**Interfaces:**
- Floresta background, paper text. Columns: brand (logo mark + "Lima Innovations LLC", tagline as plain text, not italic quotes), Services (4 links), Company (Work, Process, Service area, Get a free quote), Contact (phone, email, "Loveland, Colorado", business hours `LIMA_CONFIG.company.businessHours`). Bottom line: © year, "Licensed & insured". Links ≥ 44px tap height on mobile.

- [ ] **Step 1:** Rewrite `Footer.tsx`.
- [ ] **Step 2:** Verify: build passes; footer links resolve.
- [ ] **Step 3:** Commit `feat: footer in new system`.

### Task 11: Whole-site verification and polish

**Files:** any touched above.

- [ ] **Step 1:** `npx tsc --noEmit`, `npm run lint`, `npm run build` → all clean.
- [ ] **Step 2:** Browser pass at 1440px, 1024px, 375px on `/`, `/services`, each `/services/*`, two `/projects/*`: screenshots reviewed against the spec's anti-goals; `document.documentElement.scrollWidth === innerWidth` on each page at 375px.
- [ ] **Step 3:** Keyboard pass: Tab from top hits skip link first, then navbar; focus ring visible everywhere; Services disclosure and mobile drawer operable by keyboard.
- [ ] **Step 4:** Deep links: from `/services/decks` click "Get a free quote" → lands on `/#quote` with heading visible; `/#work` and `/#service-area` likewise.
- [ ] **Step 5:** Reduced-motion emulation on `/` and `/services/windows`.
- [ ] **Step 6:** `grep -rn "transition-all\|font-mono\|tracking-\[0\.\|uppercase" src` → no matches in new code (justify any remaining).
- [ ] **Step 7:** Commit `chore: verification fixes`.
