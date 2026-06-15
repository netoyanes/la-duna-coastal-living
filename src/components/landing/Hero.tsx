import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import heroImage from "@/assets/hero-beach.jpg";
import { useSite } from "@/i18n/LanguageContext";
import { track } from "@/site/analytics";
import LocatorStrip from "@/components/brand/LocatorStrip";

const Hero = () => {
  const { t } = useSite();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Gentle parallax: image drifts slower than the scroll, text lifts away.
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-10 scale-110">
        <img
          src={heroImage}
          alt="La Duna — oceanfront dunes on the Pacific at golden hour"
          className="w-full h-full object-cover"
          fetchPriority="high"
        />
        {/* Warm cream wash + bottom gradient for legibility */}
        <div className="absolute inset-0 bg-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink/55" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <LocatorStrip tone="light" className="justify-center mb-8" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35 }}
          className="text-display font-display font-extrabold text-sand-light mb-7"
        >
          {t.hero.title}
        </motion.h1>

        {/* Hand-drawn dune line draws itself in beneath the headline */}
        <motion.svg
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewBox="0 0 240 14"
          className="draw-line w-44 md:w-56 h-4 mx-auto mb-8"
          fill="none"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <path
            d="M3 8 C 34 1, 60 13, 92 7 S 156 1, 184 8 S 226 11, 237 5"
            stroke="hsl(var(--sand-light))"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={1}
          />
        </motion.svg>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="text-subheadline text-sand-light/90 mb-10 max-w-2xl mx-auto"
        >
          {t.hero.subhead}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#ways"
            onClick={() => track("cta_click", { location: "hero", cta: "explore_ways" })}
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-sand-light text-ink text-sm font-semibold tracking-wide uppercase hover:bg-white transition-colors duration-300 w-full sm:w-auto"
          >
            {t.hero.primaryCta}
          </a>
          <a
            href="#invitation"
            onClick={() => track("cta_click", { location: "hero", cta: "schedule_visit" })}
            className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-sand-light/50 text-sand-light text-sm font-semibold tracking-wide uppercase hover:bg-sand-light/10 transition-colors duration-300 w-full sm:w-auto"
          >
            {t.hero.secondaryCta}
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[0.6rem] tracking-[0.25em] uppercase text-sand-light/70">{t.hero.scroll}</span>
        <motion.div
          animate={reduce ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-sand-light/0 via-sand-light/60 to-sand-light/0"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
