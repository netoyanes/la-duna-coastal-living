/**
 * Seo — keeps the document title, meta description and Open Graph tags in sync
 * with the active language, and injects RealEstateAgent/Place structured data.
 *
 * The static `index.html` ships sensible Spanish defaults (so crawlers and
 * social unfurls work without JS); this component upgrades them on the client
 * and when the visitor toggles language.
 */
import { useEffect } from "react";
import { useSite } from "@/i18n/LanguageContext";
import { SITE } from "@/site/config";

function setMeta(attr: "name" | "property", key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

export const Seo = () => {
  const { t, lang } = useSite();

  useEffect(() => {
    document.title = t.meta.title;
    document.documentElement.lang = lang;

    setMeta("name", "description", t.meta.description);
    setMeta("property", "og:title", t.meta.title);
    setMeta("property", "og:description", t.meta.description);
    setMeta("property", "og:locale", lang === "es" ? "es_MX" : "en_US");
    setMeta("property", "og:site_name", SITE.brand);
    setMeta("property", "og:url", SITE.website);
    setMeta("name", "twitter:title", t.meta.title);
    setMeta("name", "twitter:description", t.meta.description);

    // Structured data — described once, language-agnostic enough to keep static.
    const ldId = "ld-json-laduna";
    let script = document.getElementById(ldId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = ldId;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "RealEstateAgent",
      name: SITE.brand,
      description: t.meta.description,
      url: SITE.website,
      areaServed: "Mazatlán, Sinaloa, México",
      address: {
        "@type": "PostalAddress",
        addressRegion: "Sinaloa",
        addressCountry: "MX",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 23.3845,
        longitude: -106.523,
      },
      sameAs: [SITE.instagramUrl, SITE.website],
    });
  }, [t, lang]);

  return null;
};

export default Seo;
