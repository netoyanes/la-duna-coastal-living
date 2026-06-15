import dunesImage from "@/assets/dunes-aerial.jpg";
import { useSite } from "@/i18n/LanguageContext";
import Reveal from "@/components/brand/Reveal";
import FilmStrip from "@/components/brand/FilmStrip";

const ThePlace = () => {
  const { t } = useSite();
  const c = t.place;

  return (
    <section id="place" className="section-padding bg-background scroll-mt-20">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image with film-strip motif */}
          <Reveal y={32} className="order-1 lg:order-1 relative">
            <div className="flex">
              <FilmStrip className="hidden md:flex self-stretch pr-4" />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                <img
                  src={dunesImage}
                  alt="Aerial view of the La Duna dunes meeting the Pacific"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/25 to-transparent" />
              </div>
            </div>
          </Reveal>

          {/* Text */}
          <Reveal delay={0.1} className="order-2 lg:order-2">
            <p className="text-micro text-primary mb-5">{c.eyebrow}</p>
            <h2 className="text-headline font-display text-ink mb-7">{c.title}</h2>
            <div className="divider-accent mb-7" />
            <div className="space-y-5 text-body text-muted-foreground">
              {c.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <p className="text-ink font-display font-semibold text-xl md:text-2xl !leading-snug pt-2">
                {c.quote}
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-border">
              {c.stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display font-bold text-2xl md:text-3xl text-primary">{s.value}</dt>
                  <dd className="text-xs text-muted-foreground mt-1 leading-snug">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ThePlace;
