/**
 * Lightweight analytics shim.
 *
 * Pushes events to `window.dataLayer` (GTM / GA4 friendly) when an analytics id
 * is configured in `SITE`. When it isn't, events are logged to the console in
 * dev and are otherwise harmless no-ops. Swap the implementation here if the
 * owner uses a different provider — every call site already routes through this.
 */
import { SITE } from "./config";

export type AnalyticsEvent =
  | "path_select"
  | "comparison_view"
  | "cta_click"
  | "form_start"
  | "form_submit"
  | "language_toggle"
  | "whatsapp_click";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: AnalyticsEvent, props: Record<string, unknown> = {}) {
  const payload = { event, ...props };

  if (typeof window !== "undefined" && SITE.analyticsId && Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
    return;
  }

  if (import.meta.env.DEV) {
    console.debug("[analytics]", payload);
  }
}
