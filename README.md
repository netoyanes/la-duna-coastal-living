# Parque Costero La Duna — Landing experience

A bilingual (ES default / EN toggle), photography-led single-page experience for
**Parque Costero La Duna**, a low-density regenerative coastal development 16 km
north of Mazatlán. Its centerpiece is the interactive **"Choose Your Way In"**
explorer (Land / Module / Fraction), wrapped in a calm premium design and an
honest confidence-and-value layer that turns first-time visitors into qualified,
in-person visits.

## Tech stack

- **Vite + React + TypeScript**
- **Tailwind CSS** with a brand design-token system (`src/index.css`)
- **shadcn/ui** primitives (Dialog, Sheet, …)
- **Framer Motion** for restrained, reduced-motion-aware animation
- Lightweight in-app **i18n** (no extra dependency) — see below

## Getting started

```sh
npm install
npm run dev      # local dev server
npm run build    # production build
npm run preview  # preview the production build
npm run lint     # eslint
```

---

## Where to change things

Almost everything an owner needs to edit lives in three files.

### 1. Copy & translations — `src/i18n/content.ts`

All on-page text lives here as a single bilingual object: `content.es` (canonical)
and `content.en`. Both share an identical TypeScript shape, so the compiler
guarantees the two languages stay in parity. Edit Spanish and English side by
side, section by section (`hero`, `place`, `ways`, `value`, `proof`, …).

**Add a language:** add a new key (e.g. `pt`) to the `content` object with the
same structure, then extend the `Lang` union in `src/i18n/content.ts` and the
toggle logic in `src/i18n/LanguageContext.tsx`.

### 2. Prices, contact & config — `src/site/config.ts`

Owner-supplied settings, each marked with a `FILL` comment:

- `whatsappNumber` — international format, digits only (essential for this market).
- `email`, `website`, `instagram*`.
- `formEndpoint` — your CRM/form POST URL. **While `null`, the lead form safely
  routes submissions to WhatsApp so no lead is lost.**
- `analyticsId` — GA4/GTM id. While `null`, analytics events are dev-console
  no-ops (see `src/site/analytics.ts`).
- `showPrices` + `prices` — La Duna's own entry prices are **hidden by default**.
  The explorer shows a "request info" label instead. Set `showPrices: true` and
  fill `prices.{land,module,fraction}` once Legal/Finance confirm the figures.

### 3. Images — `src/assets/`

Swap these files (keep the names, or update the imports):

| File | Used in |
| --- | --- |
| `hero-beach.jpg` | Hero (also copied to `public/og-image.jpg` for social sharing) |
| `dunes-aerial.jpg` | The place · **Land** path card |
| `cabin-dusk.jpg` | **Module** path card · Design & sustainability |
| `lifestyle-beach.jpg` | Experience · **Fraction** path card |

Images are lazy-loaded (except the preloaded hero) and the explorer maps each
path to its image in `PATH_IMAGES` inside
`src/components/landing/ChooseYourWayIn.tsx`. For social unfurls, also replace
`public/og-image.jpg`.

> When swapping the hero, prefer a 1600px+ wide golden-hour shot and re-export
> `public/og-image.jpg` (1200×630 recommended).

---

## Owner / legal still-to-provide (`FILL`)

These are **not invented** anywhere in the code — please supply before publishing:

- Real prices & fractional terms (`config.ts`, `content.ts`).
- Official **logo SVG** — currently a tasteful DUNA wordmark stand-in in
  `src/components/brand/Logo.tsx`.
- Hi-res **photography & renders** with usage rights.
- **Legally reviewed wording** for the legal-certainty and investment claims —
  the relevant strings in `content.ts` (`proof.points`, `value.footnote`,
  `footer.legalNote`) are written cautiously and flagged in comments.
- **WhatsApp number, form/CRM endpoint, analytics id**, and current Mazatlán
  market figures to cite (the `proof.momentum` numbers are from the brief and
  should be re-verified).

## Brand system notes

- **Palette** (`src/index.css`): warm cream canvas, deep olive primary, near-black
  brown ink, muted surf-teal accent — set as HSL design tokens, surfaced through
  Tailwind (`bg-primary`, `text-ink`, `text-surf`, `bg-sand-light`, …).
- **Type:** display face is **Bricolage Grotesque** (a heavy, characterful
  grotesque used as a stand-in for the deck's Clash Display / Hatton). Body is
  **Inter**. To swap, change the `@import` and `font-family` in `src/index.css`
  and `fontFamily.display` in `tailwind.config.ts`.
- **Motion:** all animations honor `prefers-reduced-motion`.
- **Brand motifs:** `Logo`, `LocatorStrip` (the coordinate signature) and
  `FilmStrip` live in `src/components/brand/`.

## Page structure

`Hero → The place → Choose Your Way In → Where your investment stands → Why it's
real → The experience → Design & sustainability → The team → The invitation →
Footer`. Sections are composed in `src/pages/Index.tsx`.

## Analytics events

Routed through `src/site/analytics.ts` (`track(...)`): `path_select`,
`comparison_view`, `cta_click`, `form_start`, `form_submit`,
`language_toggle`, `whatsapp_click`.

## Accessibility & performance

- WCAG-minded: keyboard-navigable explorer (shadcn Dialog focus trap),
  semantic headings, labelled form fields, focus rings, alt text,
  reduced-motion support.
- Responsive and mobile-first; the explorer and comparison table reflow to
  stacked cards on phones.
- Lazy-loaded imagery, preloaded hero, language-aware `<title>`, meta, Open
  Graph and JSON-LD structured data (`src/components/Seo.tsx`).
