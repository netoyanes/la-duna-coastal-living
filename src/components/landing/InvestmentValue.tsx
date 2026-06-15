import { Check } from "lucide-react";
import { useSite } from "@/i18n/LanguageContext";
import Reveal from "@/components/brand/Reveal";

const InvestmentValue = () => {
  const { t } = useSite();
  const c = t.value;

  return (
    <section id="value" className="section-padding bg-background scroll-mt-20">
      <div className="container-wide">
        <Reveal className="max-w-2xl mb-12 lg:mb-16">
          <p className="text-micro text-primary mb-5">{c.eyebrow}</p>
          <h2 className="text-headline font-display text-ink mb-6">{c.title}</h2>
          <p className="text-body text-muted-foreground">{c.intro}</p>
        </Reveal>

        {/* Desktop: table. Mobile: stacked cards. Same data, responsive shape. */}
        <Reveal delay={0.1}>
          <div className="hidden md:block rounded-2xl border border-border overflow-hidden">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-secondary">
                  <th scope="col" className="p-5 text-left text-micro text-muted-foreground">{c.cols.option}</th>
                  <th scope="col" className="p-5 text-left text-micro text-muted-foreground w-44">{c.cols.capital}</th>
                  <th scope="col" className="p-5 text-left text-micro text-muted-foreground">{c.cols.gives}</th>
                </tr>
              </thead>
              <tbody>
                {c.rows.map((row) => (
                  <tr
                    key={row.label}
                    className={`border-t border-border ${row.highlight ? "bg-primary/[0.06]" : ""}`}
                  >
                    <td className="p-5 align-top">
                      <span
                        className={`font-display font-bold text-lg ${row.highlight ? "text-primary" : "text-ink"}`}
                      >
                        {row.label}
                      </span>
                    </td>
                    <td className="p-5 align-top">
                      <span className={`text-sm font-semibold ${row.highlight ? "text-primary" : "text-ink"}`}>
                        {row.capital}
                      </span>
                    </td>
                    <td className="p-5 align-top text-sm text-muted-foreground">
                      <span className="inline-flex items-start gap-2">
                        {row.highlight && <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" strokeWidth={2.5} />}
                        <span className={row.highlight ? "text-ink" : ""}>{row.gives}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-4">
            {c.rows.map((row) => (
              <div
                key={row.label}
                className={`rounded-2xl border p-5 ${row.highlight ? "border-primary bg-primary/[0.06]" : "border-border bg-card"}`}
              >
                <p className={`font-display font-bold text-lg ${row.highlight ? "text-primary" : "text-ink"}`}>
                  {row.label}
                </p>
                <p className={`text-sm font-semibold mt-1 ${row.highlight ? "text-primary" : "text-ink"}`}>
                  {row.capital}
                </p>
                <p className="text-sm text-muted-foreground mt-2">{row.gives}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="text-xs text-muted-foreground mt-6 max-w-2xl">{c.footnote}</p>
        </Reveal>
      </div>
    </section>
  );
};

export default InvestmentValue;
