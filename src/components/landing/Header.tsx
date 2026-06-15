import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { useSite } from "@/i18n/LanguageContext";
import { track } from "@/site/analytics";
import Logo from "@/components/brand/Logo";
import LanguageToggle from "@/components/brand/LanguageToggle";

const Header = () => {
  const { t } = useSite();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#place", label: t.nav.place },
    { href: "#ways", label: t.nav.ways },
    { href: "#value", label: t.nav.value },
    { href: "#proof", label: t.nav.proof },
    { href: "#experience", label: t.nav.experience },
    { href: "#team", label: t.nav.team },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/90 backdrop-blur-md py-3 shadow-sm" : "bg-transparent py-5"
      }`}
    >
      <div className="container-wide flex items-center justify-between gap-4 px-6 lg:px-12">
        <a href="#top" aria-label={`${t.nav.place} — La Duna`} className="shrink-0">
          <Logo tone={scrolled ? "ink" : "light"} />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-300 hover:opacity-100 ${
                scrolled ? "text-foreground/80 hover:text-foreground" : "text-sand-light/90 hover:text-sand-light"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle tone={scrolled ? "ink" : "light"} />

          <a
            href="#invitation"
            onClick={() => track("cta_click", { location: "header", cta: "schedule_visit" })}
            className={`hidden sm:inline-flex items-center px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-300 ${
              scrolled
                ? "bg-primary text-primary-foreground hover:bg-olive-deep"
                : "bg-sand-light/95 text-ink hover:bg-sand-light"
            }`}
          >
            {t.nav.cta}
          </a>

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger
              aria-label="Menu"
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                scrolled ? "text-foreground hover:bg-foreground/5" : "text-sand-light hover:bg-sand-light/10"
              }`}
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-border w-[78vw] max-w-sm">
              <div className="mt-10 flex flex-col gap-1">
                {links.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <a
                      href={link.href}
                      className="py-3 text-lg font-display font-semibold text-foreground border-b border-border/60"
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <a
                    href="#invitation"
                    onClick={() => track("cta_click", { location: "mobile_menu", cta: "schedule_visit" })}
                    className="mt-6 inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold uppercase tracking-wide"
                  >
                    {t.nav.cta}
                  </a>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
