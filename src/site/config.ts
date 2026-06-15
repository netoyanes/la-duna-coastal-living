/**
 * La Duna — Central site configuration.
 *
 * This file holds the non-translatable, owner-supplied settings. Items marked
 * with `FILL` are decisions only the owner can supply (prices, contact details,
 * analytics, real legal wording). Swap the placeholders below before publishing.
 *
 * Nothing here is invented marketing data — figures used elsewhere in the site
 * (e.g. the market benchmark) come from the project brief and are clearly
 * sourced. La Duna's own entry prices are intentionally NOT shown until the
 * owner confirms them; the explorer falls back to a "request info" call to
 * action instead.
 */

export const SITE = {
  brand: "Parque Costero La Duna",
  shortBrand: "La Duna",

  // ── Location signature ──────────────────────────────────────────────
  // Used in the locator strip that appears as a brand motif across sections.
  locator: {
    place: "Mazatlán, Sinaloa",
    lat: "23° 23.07′ N",
    lng: "106° 31.38′ W",
    year: "2026",
  },

  // ── Contact & conversion ────────────────────────────────────────────
  // FILL: replace with the real WhatsApp number in international format
  // (digits only, no +, spaces or dashes) e.g. "5216691234567".
  whatsappNumber: "5210000000000",
  // FILL: replace with the real contact email.
  email: "hola@parqueladuna.com",
  // FILL: replace with the real form / CRM endpoint. When left null the form
  // falls back to opening WhatsApp / a mailto so no leads are ever lost.
  formEndpoint: null as string | null,

  // ── Web presence ────────────────────────────────────────────────────
  website: "https://www.parqueladuna.com",
  instagramHandle: "@parquecosteroladuna",
  instagramUrl: "https://instagram.com/parquecosteroladuna",

  // ── Analytics ───────────────────────────────────────────────────────
  // FILL: replace with the real measurement / GTM id. When null, analytics
  // events are logged to the console in dev and are otherwise no-ops.
  analyticsId: null as string | null,

  // ── Pricing display ─────────────────────────────────────────────────
  // FILL: La Duna's real entry prices per path. Until confirmed, keep
  // `showPrices` false so each path shows "request info" instead of a figure.
  showPrices: false,
  prices: {
    land: "", // FILL e.g. "Desde $X,XXX,XXX MXN"
    module: "", // FILL
    fraction: "", // FILL
  },
} as const;

export type SiteConfig = typeof SITE;
