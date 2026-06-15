import { ShieldCheck, Scale, Map, Droplets, Sun, TrendingUp } from "lucide-react";
import { useSite } from "@/i18n/LanguageContext";
import Reveal from "@/components/brand/Reveal";

const ICONS = [ShieldCheck, Scale, Map, Droplets, Sun, TrendingUp];

const WhyItsReal = () => {
  const { t } = useSite();
  const c = t.proof;

  return (
    <section id="proof" className="section-padding bg-olive-deep text-sand-light scroll-mt-20">
      <div className="container-wide">
        <Reveal className="max-w-2xl mb-14 lg:mb-20">
          <p className="text-micro text-sand-light/70 mb-5">{c.eyebrow}</p>
          <h2 className="text-headline font-display text-sand-light mb-6">{c.title}</h2>
          <p className="text-body text-sand-light/85">{c.intro}</p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {c.points.map((point, i) => {
            const Icon = ICONS[i] ?? ShieldCheck;
            return (
              <Reveal key={point.title} delay={(i % 3) * 0.1}>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-sand-light/10 text-sand-light mb-5">
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-display font-bold text-xl text-sand-light mb-3">{point.title}</h3>
                <p className="text-sm text-sand-light/80 leading-relaxed">{point.body}</p>
              </Reveal>
            );
          })}
        </div>

        {/* Momentum block */}
        <Reveal delay={0.1} className="mt-16 pt-12 border-t border-sand-light/20">
          <h3 className="font-display font-bold text-2xl text-sand-light mb-8">{c.momentumTitle}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {c.momentum.map((m) => (
              <p key={m.slice(0, 24)} className="text-sm text-sand-light/85 leading-relaxed border-l-2 border-surf-light/50 pl-4">
                {m}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default WhyItsReal;
