/**
 * Brand locator strip — a signature coordinate marker used across sections.
 * e.g. "Mazatlán · 23° 23.07′ N · 106° 31.38′ W · 2026"
 */
import { SITE } from "@/site/config";

interface LocatorStripProps {
  tone?: "light" | "ink" | "muted";
  className?: string;
}

const LocatorStrip = ({ tone = "ink", className = "" }: LocatorStripProps) => {
  const color =
    tone === "light"
      ? "text-sand-light/80"
      : tone === "muted"
        ? "text-muted-foreground"
        : "text-ink/70";

  const { place, lat, lng, year } = SITE.locator;
  const parts = [place, lat, lng, year];

  return (
    <p className={`locator-strip ${color} ${className}`}>
      {parts.map((part, i) => (
        <span key={part}>
          {part}
          {i < parts.length - 1 && <span className="mx-2 opacity-50">·</span>}
        </span>
      ))}
    </p>
  );
};

export default LocatorStrip;
