import { Check } from "lucide-react";
import cabinImage from "@/assets/cabin-dusk.jpg";
import { useSite } from "@/i18n/LanguageContext";
import Reveal from "@/components/brand/Reveal";

const DesignSustainability = () => {
  const { t } = useSite();
  const c = t.design;

  return (
    <section className="section-padding bg-secondary scroll-mt-20">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal y={32} className="relative aspect-[4/5] overflow-hidden rounded-2xl order-1 lg:order-2">
            <img
              src={cabinImage}
              alt="Reference architecture — a module integrated with the dune landscape"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </Reveal>

          <Reveal className="order-2 lg:order-1">
            <p className="text-micro text-primary mb-5">{c.eyebrow}</p>
            <h2 className="text-headline font-display text-ink mb-7">{c.title}</h2>
            <div className="space-y-5 text-body text-muted-foreground mb-8">
              {c.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
              {c.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-ink">
                  <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" strokeWidth={2.5} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default DesignSustainability;
