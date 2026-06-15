/**
 * Site context — language (ES default / EN toggle) + the visitor's chosen path.
 *
 * Language preference is detected from a previous visit (localStorage) or the
 * browser, defaulting to Spanish (the canonical home-market language). The
 * visitor's selected path is held here too so the final invitation can be
 * personalized ("Let's talk about your chosen path").
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { content, type Lang, type PathId } from "./content";
import { track } from "@/site/analytics";

const STORAGE_KEY = "laduna.lang";

interface SiteContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  /** The full translation dictionary for the active language. */
  t: (typeof content)[Lang];
  selectedPath: PathId | null;
  setSelectedPath: (path: PathId | null) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

function detectInitialLang(): Lang {
  if (typeof window === "undefined") return "es";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "es" || stored === "en") return stored;
  const browser = window.navigator.language?.toLowerCase() ?? "";
  // Default to Spanish unless the browser clearly prefers English.
  return browser.startsWith("en") ? "en" : "es";
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);
  const [selectedPath, setSelectedPath] = useState<PathId | null>(null);

  // Keep <html lang> and the persisted preference in sync.
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, lang);
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next = prev === "es" ? "en" : "es";
      track("language_toggle", { from: prev, to: next });
      return next;
    });
  }, []);

  const value = useMemo<SiteContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: content[lang],
      selectedPath,
      setSelectedPath,
    }),
    [lang, setLang, toggleLang, selectedPath],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used within a SiteProvider");
  return ctx;
}
