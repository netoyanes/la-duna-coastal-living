import lifestyleImage from "@/assets/lifestyle-beach.jpg";
import cabinImage from "@/assets/cabin-dusk.jpg";
import { useSite } from "@/i18n/LanguageContext";
import Reveal from "@/components/brand/Reveal";

const Experience = () => {
  const { t } = useSite();
  const c = t.experience;

  return (
    <section id="experience" className="section-padding bg-background scroll-mt-20">
      <div className="container-wide">
        <Reveal className="max-w-2xl mb-12 lg:mb-16">
          <p className="text-micro text-primary mb-5">{c.eyebrow}</p>
          <h2 className="text-headline font-display text-ink mb-6">{c.title}</h2>
          <p className="text-body text-muted-foreground">{c.intro}</p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 mb-14">
          <Reveal y={32} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <img
              src={lifestyleImage}
              alt="Walking the shoreline at La Duna"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={0.1} y={32} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <img
              src={cabinImage}
              alt="A cabaña glowing at dusk on the dune"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Activities */}
          <Reveal>
            <ul className="flex flex-wrap gap-3">
              {c.activities.map((a) => (
                <li
                  key={a}
                  className="px-4 py-2 rounded-full bg-secondary text-sm text-ink border border-border"
                >
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Rhythm of the day */}
          <Reveal delay={0.1}>
            <div className="grid sm:grid-cols-3 gap-8">
              {c.rhythm.map((r) => (
                <div key={r.time}>
                  <h4 className="font-display font-bold text-lg text-ink mb-3">{r.time}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{r.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Experience;
