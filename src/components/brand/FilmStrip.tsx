/**
 * Film-strip motif — the brand's signature left-edge vertical dashed line with
 * circular punch holes. Used sparingly as a subtle section accent, not overused.
 * Purely decorative; hidden from assistive tech.
 */
interface FilmStripProps {
  tone?: "light" | "ink";
  className?: string;
}

const FilmStrip = ({ tone = "ink", className = "" }: FilmStripProps) => {
  const dot = tone === "light" ? "bg-sand-light/40" : "bg-ink/15";
  const line = tone === "light" ? "border-sand-light/30" : "border-ink/15";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex flex-col items-center justify-between py-6 ${className}`}
    >
      <div className={`flex-1 border-l border-dashed ${line} my-2`} />
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex flex-col items-center gap-6">
          <span className={`block w-2 h-2 rounded-full ${dot}`} />
        </div>
      ))}
      <div className={`flex-1 border-l border-dashed ${line} my-2`} />
    </div>
  );
};

export default FilmStrip;
