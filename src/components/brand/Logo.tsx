/**
 * DUNA wordmark — "DUNA" with "PARQUE COSTERO" beneath and a single
 * hand-drawn wavy dune/wave underline.
 *
 * This is a tasteful, easily-replaceable stand-in for the real brand logo.
 * When the owner supplies the official logo SVG, drop it in `src/assets/` and
 * replace the markup here — every call site already uses this component.
 */
interface LogoProps {
  /** `light` for use over dark/photo backgrounds, `ink` for cream backgrounds. */
  tone?: "light" | "ink";
  /** Animate the underline drawing itself in (used once, in the hero). */
  animatedLine?: boolean;
  className?: string;
}

const Logo = ({ tone = "ink", animatedLine = false, className = "" }: LogoProps) => {
  const color = tone === "light" ? "text-sand-light" : "text-ink";
  const lineColor = tone === "light" ? "hsl(var(--sand-light))" : "hsl(var(--olive))";

  return (
    <span className={`inline-flex flex-col items-center leading-none ${color} ${className}`}>
      <span className="font-display font-extrabold tracking-tight text-2xl md:text-[1.75rem]">
        DUNA
      </span>
      <svg
        viewBox="0 0 120 10"
        className={`w-full h-2 -mt-0.5 ${animatedLine ? "draw-line" : ""}`}
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <path
          d="M2 6 C 18 1, 30 9, 46 5 S 78 1, 92 6 S 112 8, 118 4"
          stroke={lineColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength={1}
        />
      </svg>
      <span className="mt-1 text-[0.55rem] md:text-[0.6rem] tracking-[0.32em] uppercase font-medium opacity-80">
        Parque Costero
      </span>
    </span>
  );
};

export default Logo;
