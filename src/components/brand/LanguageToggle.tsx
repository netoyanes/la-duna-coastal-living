/**
 * Language toggle — switches between ES and EN. Shows the language it will
 * switch *to* (matching the `t.nav.langName` convention) and is keyboard
 * accessible with a clear pressed state.
 */
import { useSite } from "@/i18n/LanguageContext";

interface LanguageToggleProps {
  tone?: "light" | "ink";
  className?: string;
}

const LanguageToggle = ({ tone = "ink", className = "" }: LanguageToggleProps) => {
  const { lang, toggleLang } = useSite();
  const next = lang === "es" ? "EN" : "ES";

  const styles =
    tone === "light"
      ? "text-sand-light/90 border-sand-light/40 hover:bg-sand-light/10"
      : "text-foreground/80 border-foreground/20 hover:bg-foreground/5";

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={`Switch language to ${next === "EN" ? "English" : "Español"}`}
      className={`inline-flex items-center justify-center min-w-[2.5rem] px-3 py-1.5 rounded-full border text-xs font-semibold tracking-widest transition-colors duration-300 ${styles} ${className}`}
    >
      {next}
    </button>
  );
};

export default LanguageToggle;
