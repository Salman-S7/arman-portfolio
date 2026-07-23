# Arman Shaikh Portfolio — Implementation Plan

Status: planning only. This document records the repository audit and proposed
redesign sequence. No application code or supplied asset has been renamed,
moved, copied, or edited as part of this step.

## 1. Current repository assessment

### Framework and structure

- The project is a Next.js 16.2.11 App Router application using React 19.2.4
  and TypeScript 5.
- Routes and application code live in the root-level `app/` directory. There
  is no `src/` directory. Retain this architecture instead of introducing a
  disruptive `src/` migration solely to match the illustrative structure in
  `PORTFOLIO_SPEC.md`.
- TypeScript has `strict: true`, `noEmit: true`, bundler module resolution, and
  an `@/*` alias rooted at the repository. These settings are suitable.
- Tailwind CSS 4 is installed and connected through
  `@tailwindcss/postcss`; `app/globals.css` imports Tailwind, although the
  existing interface is almost entirely hand-written global CSS.
- `next.config.ts` is currently empty. It will need narrowly scoped image
  configuration for YouTube thumbnail hosts if those thumbnails use
  `next/image`.
- The root layout already provides a shared header, footer, favicon, and base
  metadata, but it does not use `next/font`, a skip link, canonical metadata,
  Open Graph/Twitter defaults, or the required exact title and description.
- Existing public routes are `/`, `/work`, `/work/[number]`, `/about`,
  `/process`, and `/contact`, plus the root not-found UI. The dynamic work route
  statically generates 22 numeric placeholder pages (`01` through `22`).
- Required routes currently missing are all four named still-project routes,
  all six motion-category routes, `sitemap.ts`, and `robots.ts`. Requests such
  as `/work/rode-microphone` currently enter `[number]` and return a 404 because
  there is no matching numeric data item.

### Current quality and validation

- `npm run lint` passes with no reported errors or warnings.
- `npm run build` passes under the normal production environment, compiling,
  type-checking, and prerendering 30 pages. An initial sandbox-only Turbopack
  failure was caused by its inability to bind an internal port, not by source
  code.
- The current visual shell is responsive at two broad breakpoints and includes
  a basic reduced-motion rule, but it is a template-like system of generated
  gradients, giant work numbers, and repeated cards rather than an
  artwork-led portfolio.
- No supplied project image or portrait is used. No `next/image` import exists.
  The “showreel” is an unavailable-source placeholder rather than the verified
  YouTube video.
- Several global client components are broader than necessary. In particular,
  the entire header is client-rendered for menu state, and the home page always
  mounts a 3.9-second intro overlay. The redesign should keep static shells as
  Server Components and isolate only interactive controls.
- The working tree already contains user-owned changes: `AGENTS.md` is
  modified, while `docs/` and `public/source-assets/` are untracked. Preserve
  those files and avoid cleanup operations that could discard them.

### Next.js 16 constraints to carry into implementation

- Continue using async `params` in dynamic App Router pages and
  `generateMetadata`; the current `[number]` page already follows the Next.js
  16 promise-based shape.
- Use Server Components by default and place `"use client"` only at the
  interactive boundary. Props crossing that boundary must be serializable.
- For the hero image, use the Next.js 16 `preload`/`fetchPriority` behavior
  deliberately. Do not introduce the now-deprecated `priority` image prop.
- Local images should have stable intrinsic dimensions or a stable `fill`
  container with accurate `sizes`. Remote YouTube images require a strict
  `remotePatterns` allowlist rather than the deprecated `images.domains`.
- Use file-based `sitemap.ts`, `robots.ts`, favicon, and Open Graph conventions.
  Each route needs a unique page title because Next.js uses it for route
  announcements.

## 2. Components and routes that can be retained

Retain infrastructure and concepts, not the existing placeholder presentation.

| Existing item | Retention decision | Required change |
| --- | --- | --- |
| `app/layout.tsx` | Retain route/layout role | Add fonts, skip link, exact global metadata, metadata base, and a semantic `main` target contract. |
| `/`, `/work`, `/about`, `/process`, `/contact` route files | Retain route locations | Replace their page composition and content against the specification. |
| `app/work/[number]/page.tsx` | Retain the static dynamic-route pattern | Replace numeric data with a typed `[slug]` strategy, or explicit named route files. Prefer one `[slug]` route backed by discriminated still/motion data, `generateStaticParams`, `generateMetadata`, and `notFound()`. |
| `SiteHeader` | Retain wordmark/navigation concept | Split the static header from client menu/scroll behavior; add active route state, ArtStation, `/contact` CTA, focus trap, Escape handling, scroll lock, and focus restoration. |
| `SiteFooter` | Retain shared footer role | Replace “since 2020” and old role copy; source every identity/contact value from central data. |
| `FilmModal` | Retain click-to-open modal concept | Connect the verified privacy-enhanced YouTube embed after interaction; add focus trap/restoration, labelled controls, responsive 16:9 media, and scroll locking. |
| `ContactForm` | Retain a small client form boundary and live notice | Replace fields/options with the specified form. Use a documented client-side demo success state unless a safe endpoint is later supplied; do not imply that a mailto handoff is a submitted form. |
| `Archive` | Retain client-side filter/view-state concept | Replace grid/index toggle with typed Stills/Motion modes and All/Product/CGI/Architecture/Environment/Motion filters. |
| `WorkCard` | Retain as the seed of an editorial project teaser | Replace generated gradients/numbers with real covers, varied aspect ratios, real metadata, and stable image sizing. |
| `not-found.tsx` | Retain route and broad editorial tone | Bring it into the new design system, exact navigation, and metadata/accessibility conventions. |
| Build, lint, TypeScript, PostCSS, favicon infrastructure | Retain | Extend configuration only where the redesign requires it. |

The current `Intro` component should not be retained. A forced, nonessential
3.9-second opening overlay conflicts with the specification’s “avoid long
loaders” direction and delays access to the artwork.

## 3. Incorrect or placeholder content to remove

- Delete the generated `works` array and all 22 “Selected Work 01–22” titles,
  cycling descriptions, generic headings, labels, numeric artwork marks, and
  gradient-only `visual--1` through `visual--6` treatments.
- Remove numeric `/work/01`–`/work/22` as portfolio destinations. The number 22
  belongs to the verified motion-video count, not 22 fabricated case studies.
- Remove or replace all generic claims such as “creating digital worlds since
  2020,” “creating since 2020,” “digital worlds, visual studies and moving
  images,” and the current third-person biography. Use the verified identity,
  four-plus years of experience, exact biography, skills, software, and journey.
- Change every incomplete “3D Artist” identity where the primary professional
  title is intended to “3D Artist & Generalist.”
- Remove the current artificial `AS` hero orbit, portrait substitute, gradient
  work art, showreel fake frame, “verified showreel source has not been
  connected” note, and fabricated visual-grid decoration where it competes with
  supplied work.
- Replace the existing five-step Observe/Shape/Surface/Illuminate/Refine process
  with the exact seven stages in the specification. Do not invent wireframes,
  node graphs, or behind-the-scenes imagery.
- Replace the current contact headline, abbreviated fields, generic project
  types, and mailto-only submission behavior with the specified content and
  form state.
- Remove the repetitive use of rounded/card-like grid treatments and archive
  layouts that make every work item structurally identical.
- Do not add clients, qualifications, awards, metrics, education, software, or
  project facts beyond the supplied documents. Always describe the RØDE work
  as an independent “Product Visualization Study,” never as commissioned,
  approved, or produced for RØDE.

## 4. Dependency changes

### Add

- `gsap`: the specified motion system.
- `@gsap/react`: React-safe GSAP lifecycle integration.
- `lucide-react`: small accessible interface icons where an icon adds clarity
  (menu, close, arrows, play); keep text labels for critical controls.

### Retain

- `next`, `react`, `react-dom`, TypeScript, ESLint and
  `eslint-config-next`.
- Tailwind CSS 4 and `@tailwindcss/postcss`. Use Tailwind selectively for
  layout/utility composition while retaining a concise token layer in global
  CSS. Do not introduce a second styling system.

### Do not add now

- Do not add Lenis initially. Native scrolling best preserves anchors,
  keyboards, reduced motion, and mobile behavior. Reconsider it only after the
  complete static and accessible site works without it.
- Do not add Three.js, React Three Fiber, Framer Motion, WebGL, a UI kit,
  carousel, focus-trap package, or video-player package. The required
  interactions are small enough to implement with native DOM behavior and
  focused React utilities.

### Remove

- No installed dependency is currently demonstrably unused at the package
  level: Tailwind is imported, and the core framework/tooling is active.
  Therefore no package removal is planned at the start. Re-audit imports after
  implementation and remove only packages that are then proven unused.

## 5. Asset organization plan

Keep `public/source-assets/` unchanged as the source-of-truth during
implementation. Copy inspected assets into semantic destinations so the
original delivery remains recoverable. Do not perform these operations until
the implementation phase.

### Inspected image mapping

| Source file | Actual visual content | Planned semantic destination/role |
| --- | --- | --- |
| `Rode Microphone-1.png` | Vertical dark studio full-product view, including shock/pop frame and tripod stand | `images/projects/rode-microphone/rode-microphone-dark-full.*`; homepage hero and dark project opener |
| `Rode Microphone-2.png` | Wide close-up of the side control knobs, input/output icons, gold headphone port, mount, and lower body | `.../rode-microphone-controls-closeup.*` |
| `Rode Microphone-3.png` | Tight portrait macro of the woven grille and its rounded frame | `.../rode-microphone-grille-detail.*` |
| `Rode Microphone-4.png` | Vertical full-product view on a bright neutral background | `.../rode-microphone-light-full.*`; comparison counterpart |
| `Robotic Vehicle - 1.png` | High front-left three-quarter view of a white four-wheel rover on a cold/snowy bridge | `images/projects/autonomous-rover/autonomous-rover-three-quarter.png` |
| `Robotic Vehicle - 2.png` | Near-orthographic overhead view showing the complete top shell and four wheels | `.../autonomous-rover-top.png` |
| `Robotic Vehicle - 3.png` | Front three-quarter view with the circular front sensor/camera and front face visible | `.../autonomous-rover-front.png` |
| `Robotic Vehicle - 4.png` | Rear three-quarter view with the vented rear panel and slim rear light visible | `.../autonomous-rover-rear.png` |
| `interior-1.jpeg` | Wide contemporary living room with daylight, dark blue wall, TV joinery, decorative ceiling lights, and seating | `images/projects/interior-visualization/contemporary-living-room-daylight.jpg` |
| `interior-2.png` | Wide neutral contemporary bedroom view with padded headboard, circular mirror, vanity, and geometric ceiling light | `.../contemporary-bedroom-wide.*` |
| `interior-3.png` | Low bedroom detail angle dominated by a foreground glass, with bed and seating beyond | `.../contemporary-bedroom-glass-detail.*` |
| `interior-4.png` | Warm-lit alternate bedroom view with the same headboard, mirror, and ceiling fixture | `.../contemporary-bedroom-warm-angle.*` |
| `interior-5.png` | Dark/evening rustic study with aged teal doors, wooden desk and chair, side bench, vase, and grazing warm light | `.../rustic-interior-evening.*` |
| `interior-6.png` | Square, wider view of the same rustic room with strong sun beams, haze, stone floor, luggage, plants, barrels, desk and aged doors | `.../rustic-interior-sunlit.*` |
| `Exterior-1.png` | Bright two-storey cream residence with curved facade feature, mountain backdrop, car, people, and landscaped drive | `images/projects/exterior-visualization/mountain-residence-day.png` |
| `Exterior-2.png` | Daylight entrance gate to a residential development, with a tiered terracotta roof, palms, gates, and visible “Vraj Vatika” sign | `.../residential-development-entrance-day.*` |
| `Exterior-3.png` | Wide street view of a contemporary residence with extensive vertical timber fins, gate, traffic, pedestrians, and trees | `.../timber-screen-residence-street-view.png` |
| `Exterior-4.png` | Corporate/industrial courtyard wall with door, emblem, person, trees and an engraved company-history timeline | `.../corporate-timeline-courtyard.png`; describe only visible content, do not infer a client relationship |
| `Exterior-5.png` | Near-square daylight street view of a modern twin-volume white-and-wood villa with deep cantilevered roofs | `.../modern-villa-day.*` |
| `Exterior-6.png` | Square night view of the same villa and streetscape, with street lamps, moving cars and a starry sky | `.../modern-villa-night.png` |
| `arman-shaikh.jpg` | Near-square seated professional portrait of Arman in a dark suit and white shirt, looking left, in an office setting | `images/arman-shaikh.jpg`; large non-circular portrait with subject-aware positioning |

The rover delivery does not contain straight orthographic front and rear
renders; the best matching files are front- and rear-three-quarter views.
Names, UI labels, and alt text must remain honest about this.

`Exterior-5.png` and `Exterior-6.png` are the only credible day/night pair.
They show the same villa from a sufficiently similar street viewpoint, but have
different framing and source dimensions. A comparison is appropriate only
after testing a shared crop that aligns the building without distorting either
render. If alignment is not convincing at all responsive sizes, present them
as an adjacent labelled pair instead.

### File-format and delivery handling

- Several files have misleading extensions: the four microphone `.png` files,
  `Exterior-2.png`, and `interior-2.png` through `interior-6.png` are JPEG
  payloads according to file inspection. During asset preparation, either
  losslessly copy with an extension matching the actual codec or intentionally
  re-encode once; do not repeatedly recompress them.
- Preserve native aspect ratios and record the inspected intrinsic dimensions
  in typed asset data. Particularly large `interior-1.jpeg` (8192×4608) should
  rely on Next.js responsive optimization and may receive a carefully generated
  archival web master if build/runtime costs prove excessive.
- Build galleries around the compositions rather than forcing every render
  into one crop. Use `object-fit: contain` in the lightbox and deliberate
  `object-position`/art direction only for editorial teasers.
- Use actual remote YouTube thumbnails, with `maxresdefault` first and
  `hqdefault` as the fallback. Do not download or fabricate stills during the
  initial implementation unless a separate asset decision is made.

## 6. Content and TypeScript data architecture

Keep verified content outside JSX in top-level `content/`, with reusable types
in `lib/types.ts` (or `content/types.ts`). There is no need to move the whole
application under `src/`.

```text
app/
  (existing routes plus work/[slug], sitemap.ts, robots.ts)
components/
  layout/ navigation/ home/ work/ gallery/ video/ motion/ forms/ ui/
content/
  artist.ts
  experience.ts
  skills.ts
  software.ts
  still-projects.ts
  motion-projects.ts
  process.ts
lib/
  types.ts
  youtube.ts
  metadata.ts
hooks/
  use-focus-trap.ts
  use-reduced-motion.ts
```

### Data model

- Implement the specified `ArtistProfile`, `ImageAsset`, `StillProject`,
  `MotionVideo`, and `MotionCategory` types.
- Extend types only where the interface requires real distinctions:
  `ExperienceItem`, `ProcessStage`, project gallery chapter/group, theme accent,
  image `objectPosition`, and a discriminant such as `kind: "still" | "motion"`.
- Store each still image once with `src`, inspected `width`, `height`, accurate
  `alt`, optional `aspectRatio`, and optional editorial crop guidance.
- Store the 22 verified motion videos exactly once in six ordered categories
  (6 Product Animation, 5 Environment, 5 CGI, 3 Architectural Animation,
  2 Anamorphic, 1 Commercial). Derive thumbnail and privacy-enhanced embed URLs
  from the YouTube ID in `lib/youtube.ts`.
- Store identity/contact information, hero copy, biography paragraphs,
  software, capability groups, experience, and process stages once. Pages
  should select and compose this data, not restate it.
- Add lookup helpers that return a typed project/category by slug and ordered
  previous/next entries. Use these helpers for archive cards, project pages,
  metadata, sitemap entries, and related-work navigation.
- Keep all default page components as Server Components. Create narrow client
  islands for navigation state, archive filters, lazy player/modal, lightbox,
  comparison range input, rover sequence, contact form state, thumbnail
  fallback, and GSAP animation wrappers.

### Route strategy and metadata

- Prefer `app/work/[slug]/page.tsx` with all ten verified slugs returned from
  `generateStaticParams`. Dispatch to a still-project or motion-category
  template based on the typed discriminant.
- Await `params` in both the page and `generateMetadata`, call `notFound()` for
  unknown slugs, and generate exact titles/descriptions, canonical URLs, Open
  Graph and Twitter fields from central data.
- Define `metadataBase` only after the production origin is confirmed. Until
  then, make the missing canonical origin an explicit configuration warning;
  do not invent a domain.

## 7. Page-by-page implementation sequence

### Phase 1 — Foundation and verified data

1. Preserve the root App Router and configuration. Add content/type modules,
   YouTube helpers, metadata helpers, fonts, design tokens, shared grid, focus
   styles, and responsive primitives.
2. Copy/normalize inspected assets according to the mapping above and enter
   their exact dimensions/alt text in `still-projects.ts`.
3. Add only GSAP, `@gsap/react`, and Lucide. Configure strict YouTube image
   `remotePatterns`.
4. Rebuild the shared layout, header, mobile menu, footer, buttons, section
   labels, artwork frame, project header, media figure, and contact CTA.

### Phase 2 — Complete static responsive routes, without advanced motion

5. Build `/work` first so every verified still project and motion category has
   a navigable editorial entry and functional filter.
6. Build the four still routes in this order:
   `/work/rode-microphone` (establish product gallery and independent-study
   language), `/work/autonomous-rover`, `/work/interior-visualization`, then
   `/work/exterior-visualization`.
7. Build a reusable motion-category template, then instantiate
   `/work/product-animation`, `/work/environment`, `/work/cgi`,
   `/work/architectural-animation`, `/work/anamorphic`, and `/work/commercial`.
   Render real thumbnails only at this stage, never initial iframes.
8. Build `/about` with the supplied rectangular portrait, biography, software,
   skills, complete experience timeline, showreel trigger, and contact CTA.
9. Build `/process` with the exact seven stages and honest cropped details from
   supplied final renders only.
10. Build `/contact` with exact identity/details and the complete accessible
    demo form. Document the future endpoint connection at the data/component
    boundary.
11. Build `/` last among content pages because it composes every established
    primitive in the exact 14-section order: Hero, Profile, Objects/Spaces/
    Motion, RØDE, Rover, Showreel, Interiors, Motion Categories, Exteriors,
    Capabilities, Software, Experience, About Preview, Contact.
12. Refresh `not-found.tsx`; add `sitemap.ts`, `robots.ts`, favicon handling,
    and a real social-sharing fallback from supplied artwork.

### Phase 3 — Interaction

13. Add the accessible full-screen gallery/lightbox.
14. Add click-to-create privacy-enhanced YouTube players and the showreel
    modal, including thumbnail fallback.
15. Add the RØDE dark/light reveal, rover four-image sequence with ordinary
    gallery fallback, and the villa day/night comparison only after confirming
    crop alignment.
16. Complete mobile menu focus management and contact form validation/success
    announcements.

### Phase 4 — Restrained motion

17. Add reusable GSAP utilities for masked headings, clip reveals, small
    metadata staggers, section color transitions, navigation compression,
    timeline drawing, and limited parallax.
18. Add project-specific transitions without fake 3D, scroll hijacking, long
    loaders, continuous motion, or autoplay sound. Use `gsap.context()` with
    cleanup and make reduced-motion/static behavior the first-class fallback.
19. Reassess whether any smooth-scroll dependency is necessary. Default to
    native scroll.

### Phase 5 — Validation and polish

20. Validate content/data counts and every direct route, then run lint, build,
    keyboard, responsive, reduced-motion, media, hydration/console, and
    Lighthouse checks. Fix errors and warnings before deployment.

## 8. Accessibility and performance considerations

### Accessibility

- Add a visible-on-focus skip link targeting one `main` region per page.
- Maintain one descriptive `h1`, logical nested headings, landmarks, unique
  route titles, descriptive link text, and visible high-contrast focus rings.
- Give header/menu/modal/lightbox controls minimum practical touch targets and
  text labels. Do not rely on icons, color, hover, or pointer position alone.
- Mobile menu, showreel/player dialog, and lightbox must trap focus, close on
  Escape, restore focus to their trigger, lock background scroll, and expose
  accurate `aria-expanded`, `aria-controls`, names, and dialog descriptions.
- Lightbox controls must support previous/next keyboard operation and announce
  the current image count. Images need content-specific alt text; purely
  decorative overlays receive empty alt/`aria-hidden`.
- Implement the comparison as a labelled native range input usable by keyboard
  and touch. Its labels must explain day/night states. Offer two static images
  when reduced motion or alignment constraints make comparison inappropriate.
- Provide normal static rover images in source order before enhancing them into
  a scroll sequence. Never require scrolling gestures to discover essential
  content.
- Keep native YouTube controls, give every iframe a unique title, and create
  the iframe only after explicit Play activation. Never autoplay sound before
  interaction.
- Use explicit form labels, correct autocomplete/input types, field-level
  errors, an `aria-live` submission message, and a truthful demo-state notice.
- Apply `prefers-reduced-motion` in CSS and JS. Disable parallax, clip-path
  travel, scroll sequencing, smooth scroll, and page transitions while keeping
  all content visible.
- Verify text and control contrast across dark graphite, cool rover, warm
  interior, bright exterior, and black motion themes.

### Performance

- Keep page/layout/content rendering on the server and client JavaScript scoped
  to interactive islands. Dynamically import heavy gallery, comparison, player,
  and animation code where it creates a measurable route benefit.
- Use `next/image` for all local artwork with native dimensions or stable aspect
  boxes, accurate `sizes`, default lazy loading below the fold, and no layout
  shifts. Preload/fetch-prioritize only the actual homepage LCP hero.
- Preserve image composition. Do not increase `quality` for already compressed
  JPEG sources without visual evidence; Next.js 16 allows only configured image
  quality values.
- Do not preload gallery images, all font styles, all route interactions, or all
  YouTube media. Limit font families/weights and apply `next/font` variables at
  the narrowest useful shared layout.
- Render thumbnail buttons in grids and instantiate one iframe only when its
  video is activated. Use `youtube-nocookie.com`, responsive 16:9 sizing, and a
  max-resolution-to-HQ thumbnail fallback.
- Use transform/opacity for animation, avoid forced layout in scroll handlers,
  batch observers, clean up GSAP contexts/listeners, and test mobile CPU/network
  behavior.
- Target Lighthouse scores are development goals (Performance 90+,
  Accessibility/Best Practices/SEO 95+), never marketing claims.

## 9. Risks or missing assets

| Risk or gap | Impact | Mitigation / decision needed |
| --- | --- | --- |
| Production website origin is not supplied | Canonicals, `metadataBase`, sitemap and robots absolute URLs cannot be finalized honestly | Provide the final domain before SEO sign-off; use an explicit environment/config placeholder in development. |
| No dedicated Open Graph/social image is supplied | A project render must serve as the fallback | Art-direct one supplied render non-destructively through metadata/image composition; do not generate unrelated art. |
| Motion thumbnails are remote and their availability/`maxresdefault` support can vary | Broken or low-resolution category cards | Implement `hqdefault` fallback after error and strict remote host configuration; validate all 22 IDs during implementation. |
| No contact form endpoint is configured | Form cannot send data to a server | Ship the specified accessible client demo state with a clear developer note until a safe endpoint is chosen. Do not expose secrets or claim delivery. |
| Rover views are oblique rather than true straight front/rear | Required viewpoint naming could overstate the supplied images | Label them front three-quarter/rear three-quarter in alt text and narrative; use the required semantic roles only as route data organization. |
| Exterior day/night pair has different framing and dimensions | A slider may ghost or jump between images | Test a common responsive crop; fall back to a labelled static pair if alignment is not robust. |
| Source filenames do not always match their actual codec | Confusing caching/tooling and accidental recompression | Normalize extensions/codecs once during asset preparation and record the final dimensions in data. |
| No project dates, clients, briefs, outcomes, awards, metrics, education, captions, or detailed production breakdowns are supplied | Case-study depth must remain limited | Use only the provided descriptions/capabilities and visual observation; do not invent context. |
| Exterior renders contain visible signs, company-history text, logos/emblems, cars, and people | Copy could accidentally imply clients or endorsements | Alt text should describe visible architecture neutrally; do not name a client or relationship unless later verified. |
| `interior-1.jpeg` is 8192×4608 and several images are already compressed JPEGs | Build/runtime processing and payload cost | Use responsive image sizing, test optimizer cost, and create at most one well-controlled web master where necessary. |
| Exact browser/device support and analytics requirements are unspecified | Final compatibility/measurement scope is unclear | Use Next.js supported-browser defaults; request analytics/consent requirements separately before adding scripts. |
| Current user-owned docs/assets are untracked and `AGENTS.md` is modified | Broad cleanup could lose source material | Preserve all existing files and keep redesign commits narrowly scoped. |

The expected portrait is present and valid; there is no missing-person/stock
image blocker.

## 10. Validation checklist

### Repository and data

- [ ] `npm run lint` passes with no warnings.
- [ ] `npm run build` passes with no TypeScript, route, metadata, image, or
      hydration errors.
- [ ] No `any`, duplicate content, dead component, unused dependency, fake
      metric, award, client, project, or qualification remains.
- [ ] Artist identity, contact details, biography, five software tools, skill
      groups, seven process stages, and four experience entries match the
      supplied documents.
- [ ] Motion data contains exactly 22 unique IDs in the supplied order and
      category counts are 6/5/5/3/2/1.
- [ ] RØDE is consistently identified as a product visualization study with no
      official relationship implied.

### Routes and SEO

- [ ] `/`, `/work`, all ten `/work/{slug}` routes, `/about`, `/process`, and
      `/contact` work on client navigation, direct load, and refresh.
- [ ] Unknown work slugs and unknown site URLs show the accessible 404.
- [ ] Every page has a unique descriptive title, expected description,
      canonical, Open Graph/Twitter data, and one meaningful `h1`.
- [ ] `sitemap.ts`, `robots.ts`, favicon, and social fallback resolve against
      the confirmed production origin.

### Assets and media

- [ ] Every supplied image is used intentionally and maps to its inspected
      visual content.
- [ ] Local images use `next/image`, stable dimensions/aspect ratios, accurate
      alt text, responsive `sizes`, and deliberate composition.
- [ ] Only the true hero is preload/fetch-prioritized; below-fold galleries
      remain lazy.
- [ ] All 22 thumbnail URLs and the showreel thumbnail are tested, including HQ
      fallback.
- [ ] No YouTube iframe exists before user interaction; embeds use
      `youtube-nocookie.com`, unique titles, responsive sizing, and fullscreen.
- [ ] Lightbox, RØDE reveal, rover sequence/fallback, and villa comparison or
      static fallback work without broken images.

### Accessibility and interaction

- [ ] Skip link, landmarks, heading hierarchy, active navigation, focus
      indicators, and 44px-class practical touch targets are verified.
- [ ] Every link, button, filter, range input, gallery control, video trigger,
      form field, and menu works with keyboard alone.
- [ ] Menu, dialogs, and lightbox trap/restore focus, close on Escape, and lock
      background scroll without leaving hidden content focusable.
- [ ] Essential information is not hover-only; screen-reader names and live
      announcements are meaningful.
- [ ] Form required/optional state, invalid state, and demo success state are
      accurate and announced.
- [ ] Reduced-motion mode presents all content with no parallax, scroll
      sequence dependency, smooth-scroll behavior, or long transition.
- [ ] No sound autoplays and no motion causes avoidable vestibular discomfort.
- [ ] Color contrast is tested in every project theme.

### Responsive, runtime, and performance

- [ ] Layouts are visually tested at 375, 430, 768, 1024, 1280, 1440, and
      1920px, including portrait/landscape mobile and touch operation.
- [ ] Artwork is not unintentionally cropped and the exterior comparison stays
      aligned; otherwise its static fallback is used.
- [ ] There are no console errors, failed media requests, React warnings,
      layout shifts, or stale event listeners after route changes.
- [ ] Mobile navigation, filters, player, modal, lightbox, comparison, form,
      and direct-route refreshes are tested in production build mode.
- [ ] Lighthouse targets are measured on representative home, archive,
      still-project, motion-category, about, and contact routes.

