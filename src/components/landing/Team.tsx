import { useSite } from "@/i18n/LanguageContext";
import Reveal from "@/components/brand/Reveal";

/** Initials placeholder until real headshots are supplied (see README). */
function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const Team = () => {
  const { t } = useSite();
  const c = t.team;

  return (
    <section id="team" className="section-padding bg-background scroll-mt-20">
      <div className="container-wide">
        <Reveal className="max-w-2xl mb-12 lg:mb-16">
          <p className="text-micro text-primary mb-5">{c.eyebrow}</p>
          <h2 className="text-headline font-display text-ink mb-6">{c.title}</h2>
          <p className="text-body text-muted-foreground">{c.intro}</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {c.members.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <div className="text-center sm:text-left">
                {/* Replace this initials circle with a real photo (e.g. an <img>). */}
                <div className="mx-auto sm:mx-0 w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center font-display font-bold text-2xl mb-5">
                  {initials(m.name)}
                </div>
                <h3 className="font-display font-bold text-lg text-ink">{m.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{m.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
