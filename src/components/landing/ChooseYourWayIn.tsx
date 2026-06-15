import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useSite } from "@/i18n/LanguageContext";
import type { PathId } from "@/i18n/content";
import { SITE } from "@/site/config";
import { track } from "@/site/analytics";
import Reveal from "@/components/brand/Reveal";

import landImg from "@/assets/dunes-aerial.jpg";
import moduleImg from "@/assets/cabin-dusk.jpg";
import fractionImg from "@/assets/lifestyle-beach.jpg";

const PATH_IMAGES: Record<PathId, string> = {
  land: landImg,
  module: moduleImg,
  fraction: fractionImg,
};

/** Entry indicator: a real price when the owner has enabled them, else a label. */
function entryText(id: PathId, fallback: string) {
  if (SITE.showPrices && SITE.prices[id]) return SITE.prices[id];
  return fallback;
}

const ChooseYourWayIn = () => {
  const { t, selectedPath, setSelectedPath } = useSite();
  const reduce = useReducedMotion();
  const c = t.ways;
  const [openPath, setOpenPath] = useState<PathId | null>(null);
  const [showCompare, setShowCompare] = useState(false);

  const active = c.paths.find((p) => p.id === openPath) ?? null;

  const handleExpand = (id: PathId) => {
    setOpenPath(id);
    track("path_select", { path: id, action: "expand" });
  };

  const handleChoose = (id: PathId) => {
    setSelectedPath(id);
    setOpenPath(null);
    track("path_select", { path: id, action: "choose" });
    // Move the visitor toward the conversion step.
    document.getElementById("invitation")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  const toggleCompare = () => {
    setShowCompare((prev) => {
      if (!prev) track("comparison_view", {});
      return !prev;
    });
  };

  return (
    <section id="ways" className="section-padding bg-secondary scroll-mt-20">
      <div className="container-wide">
        <Reveal className="text-center max-w-2xl mx-auto mb-14 lg:mb-20">
          <p className="text-micro text-primary mb-5">{c.eyebrow}</p>
          <h2 className="text-headline font-display text-ink mb-6">{c.title}</h2>
          <p className="text-body text-muted-foreground">{c.intro}</p>
        </Reveal>

        {/* Path cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {c.paths.map((path, i) => {
            const isSelected = selectedPath === path.id;
            return (
              <Reveal key={path.id} delay={i * 0.1}>
                <article
                  className={`group relative h-full flex flex-col overflow-hidden rounded-2xl bg-background border transition-all duration-500 ${
                    isSelected ? "border-primary ring-2 ring-primary/30" : "border-border hover:border-primary/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleExpand(path.id)}
                    className="relative aspect-[5/4] overflow-hidden text-left"
                    aria-label={`${c.expand} — ${path.name}`}
                  >
                    <img
                      src={PATH_IMAGES[path.id]}
                      alt={path.kind}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <span className="text-micro text-sand-light/80">{path.kind}</span>
                      <h3 className="font-display font-bold text-2xl text-sand-light mt-1">{path.name}</h3>
                    </div>
                    {isSelected && (
                      <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-primary-foreground text-[0.65rem] font-semibold uppercase tracking-wide">
                        <Check className="w-3 h-3" /> {c.selectedNote}
                      </span>
                    )}
                  </button>

                  <div className="flex flex-col flex-1 p-6">
                    <p className="font-display font-semibold text-lg text-ink leading-snug">{path.hook}</p>
                    <p className="mt-3 text-sm font-semibold text-primary">{entryText(path.id, path.entryLabel)}</p>
                    <button
                      type="button"
                      onClick={() => handleExpand(path.id)}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-primary transition-colors self-start"
                    >
                      {c.expand}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Comparison toggle */}
        <Reveal className="mt-12 text-center">
          <button
            type="button"
            onClick={toggleCompare}
            aria-expanded={showCompare}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary/30 text-sm font-semibold text-primary hover:bg-primary/5 transition-colors"
          >
            {showCompare ? c.compareHide : c.compareToggle}
          </button>
        </Reveal>

        <AnimatePresence initial={false}>
          {showCompare && (
            <motion.div
              key="compare"
              initial={reduce ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduce ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <ComparisonTable />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Expanded path panel */}
      <Dialog open={openPath !== null} onOpenChange={(o) => !o && setOpenPath(null)}>
        <DialogContent className="max-w-3xl bg-background border-border p-0 overflow-hidden max-h-[90vh] overflow-y-auto">
          {active && (
            <>
              <div className="relative aspect-[16/9] w-full">
                <img src={PATH_IMAGES[active.id]} alt={active.kind} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 md:p-8">
                  <span className="text-micro text-sand-light/80">{active.kind}</span>
                  <DialogTitle className="font-display font-extrabold text-3xl md:text-4xl text-sand-light mt-1">
                    {active.name}
                  </DialogTitle>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <DialogHeader className="space-y-0 text-left">
                  <DialogDescription className="text-body text-muted-foreground">
                    {active.narrative}
                  </DialogDescription>
                </DialogHeader>

                <h4 className="text-micro text-primary mt-8 mb-4">{c.includesTitle}</h4>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                  {active.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-ink">
                      <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" strokeWidth={2.5} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => handleChoose(active.id)}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold uppercase tracking-wide hover:bg-olive-deep transition-colors"
                  >
                    {c.selectCta}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#invitation"
                    onClick={() => {
                      setSelectedPath(active.id);
                      setOpenPath(null);
                      track("cta_click", { location: "path_panel", cta: "schedule_visit", path: active.id });
                    }}
                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-primary/30 text-sm font-semibold uppercase tracking-wide text-primary hover:bg-primary/5 transition-colors"
                  >
                    {t.nav.cta}
                  </a>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

/** Elegant, non-spreadsheet-y side-by-side comparison of the three paths. */
const ComparisonTable = () => {
  const { t } = useSite();
  const c = t.ways;
  const rows: { key: keyof typeof c.compareCols; field: keyof (typeof c.paths)[number]["compare"] }[] = [
    { key: "ownership", field: "ownership" },
    { key: "entry", field: "entry" },
    { key: "use", field: "use" },
    { key: "upside", field: "upside" },
  ];

  return (
    <div className="mt-8 rounded-2xl border border-border bg-background overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse">
        <caption className="sr-only">{c.compareTitle}</caption>
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="p-5 text-left text-micro text-muted-foreground font-semibold w-44" />
            {c.paths.map((p) => (
              <th key={p.id} scope="col" className="p-5 text-left">
                <span className="block font-display font-bold text-lg text-ink">{p.name}</span>
                <span className="block text-xs text-muted-foreground font-normal mt-0.5">{p.kind}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-b border-border/60 last:border-0">
              <th scope="row" className="p-5 text-left text-micro text-primary font-semibold align-top">
                {c.compareCols[row.key]}
              </th>
              {c.paths.map((p) => (
                <td key={p.id} className="p-5 text-sm text-ink align-top">
                  {p.compare[row.field]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ChooseYourWayIn;
