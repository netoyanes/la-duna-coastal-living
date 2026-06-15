import { Instagram } from "lucide-react";
import { useSite } from "@/i18n/LanguageContext";
import { SITE } from "@/site/config";
import Logo from "@/components/brand/Logo";
import LocatorStrip from "@/components/brand/LocatorStrip";
import LanguageToggle from "@/components/brand/LanguageToggle";

const Footer = () => {
  const { t } = useSite();

  return (
    <footer className="bg-ink text-sand-light/80">
      <div className="container-wide px-6 lg:px-12 py-14">
        <div className="flex flex-col lg:flex-row justify-between gap-10">
          <div className="space-y-4">
            <Logo tone="light" className="items-start" />
            <p className="text-sm text-sand-light/70 max-w-xs">{t.footer.tagline}</p>
          </div>

          <div className="flex flex-col gap-5 lg:items-end">
            <div className="flex items-center gap-5">
              <a
                href={SITE.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:text-sand-light transition-colors"
              >
                {SITE.website.replace("https://", "")}
              </a>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${SITE.instagramHandle}`}
                className="inline-flex items-center gap-2 text-sm hover:text-sand-light transition-colors"
              >
                <Instagram className="w-4 h-4" /> {SITE.instagramHandle}
              </a>
            </div>
            <LanguageToggle tone="light" />
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-sand-light/15 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <LocatorStrip tone="light" className="text-sand-light/60" />
          <div className="flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-2 text-xs text-sand-light/55">
            <a href="#" className="hover:text-sand-light/90 transition-colors">
              {t.footer.privacy}
            </a>
            <span>
              © {new Date().getFullYear()} {SITE.brand}. {t.footer.rights}
            </span>
          </div>
        </div>

        <p className="mt-6 text-[0.7rem] text-sand-light/40 max-w-3xl leading-relaxed">{t.footer.legalNote}</p>
      </div>
    </footer>
  );
};

export default Footer;
