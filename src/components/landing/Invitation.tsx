import { useMemo, useState } from "react";
import { Mail, MessageCircle, Instagram, Check } from "lucide-react";
import { useSite } from "@/i18n/LanguageContext";
import type { PathId } from "@/i18n/content";
import { SITE } from "@/site/config";
import { track } from "@/site/analytics";
import Reveal from "@/components/brand/Reveal";
import LocatorStrip from "@/components/brand/LocatorStrip";

const Invitation = () => {
  const { t, lang, selectedPath, setSelectedPath } = useSite();
  const c = t.invitation;
  const paths = t.ways.paths;

  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState(false);

  const selectedName = useMemo(
    () => paths.find((p) => p.id === selectedPath)?.name ?? "",
    [paths, selectedPath],
  );

  /** Compose the WhatsApp / fallback message including the chosen path. */
  const composeMessage = () => {
    const pathLine = selectedName ? `${c.pathPrefix} ${selectedName}. ` : "";
    const intro =
      lang === "es"
        ? `Hola, me interesa Parque Costero La Duna. ${pathLine}`
        : `Hi, I'm interested in Parque Costero La Duna. ${pathLine}`;
    const details = [
      form.name && `${c.form.name}: ${form.name}`,
      form.email && `${c.form.email}: ${form.email}`,
      form.message && `${c.form.message}: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    return `${intro}${details ? "\n\n" + details : ""}`.trim();
  };

  const whatsappHref = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(composeMessage())}`;

  const handleStart = () => {
    if (!touched) {
      setTouched(true);
      track("form_start", { path: selectedPath ?? "none" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    track("form_submit", { path: selectedPath ?? "none", channel: SITE.formEndpoint ? "endpoint" : "fallback" });

    const payload = { ...form, path: selectedPath, lang };

    if (SITE.formEndpoint) {
      try {
        await fetch(SITE.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } catch {
        // If the endpoint fails, fall back to WhatsApp so no lead is lost.
        window.open(whatsappHref, "_blank", "noopener");
      }
    } else {
      // No CRM endpoint configured yet — route the lead through WhatsApp.
      window.open(whatsappHref, "_blank", "noopener");
    }

    setSubmitted(true);
  };

  return (
    <section id="invitation" className="section-padding bg-primary text-primary-foreground scroll-mt-20">
      <div className="container-narrow">
        <Reveal className="text-center mb-12">
          <p className="text-micro text-sand-light/70 mb-5">{c.eyebrow}</p>
          <h2 className="text-headline font-display text-sand-light mb-6">{c.title}</h2>
          <p className="text-body text-sand-light/90 max-w-2xl mx-auto">{c.body}</p>
          {selectedName && (
            <p className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand-light/15 text-sand-light text-sm font-semibold">
              <Check className="w-4 h-4" /> {c.pathPrefix} {selectedName}
            </p>
          )}
        </Reveal>

        {submitted ? (
          <Reveal className="max-w-xl mx-auto text-center rounded-2xl bg-sand-light/10 border border-sand-light/20 p-10">
            <div className="mx-auto w-14 h-14 rounded-full bg-sand-light/20 flex items-center justify-center mb-5">
              <Check className="w-7 h-7 text-sand-light" />
            </div>
            <h3 className="font-display font-bold text-2xl text-sand-light mb-3">{c.form.successTitle}</h3>
            <p className="text-sand-light/85">{c.form.successBody}</p>
          </Reveal>
        ) : (
          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} onChange={handleStart} className="max-w-xl mx-auto space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field
                  id="name"
                  label={c.form.name}
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  required
                  autoComplete="name"
                />
                <Field
                  id="phone"
                  label={c.form.phone}
                  type="tel"
                  value={form.phone}
                  onChange={(v) => setForm({ ...form, phone: v })}
                  required
                  autoComplete="tel"
                />
              </div>

              <Field
                id="email"
                label={c.form.email}
                type="email"
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                required
                autoComplete="email"
              />

              <div>
                <label htmlFor="path" className="block text-sm font-medium text-sand-light/90 mb-2">
                  {c.form.path}
                </label>
                <select
                  id="path"
                  value={selectedPath ?? ""}
                  onChange={(e) => setSelectedPath((e.target.value || null) as PathId | null)}
                  className="w-full px-4 py-3 rounded-lg bg-sand-light/10 border border-sand-light/25 text-sand-light focus:outline-none focus:ring-2 focus:ring-sand-light/50 [&>option]:text-ink"
                >
                  <option value="">{c.form.pathPlaceholder}</option>
                  {paths.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — {p.kind}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-sand-light/90 mb-2">
                  {c.form.message} <span className="text-sand-light/50">{c.form.messageOptional}</span>
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-sand-light/10 border border-sand-light/25 text-sand-light placeholder:text-sand-light/40 focus:outline-none focus:ring-2 focus:ring-sand-light/50 resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center px-7 py-4 rounded-full bg-sand-light text-ink text-sm font-semibold uppercase tracking-wide hover:bg-white transition-colors"
                >
                  {c.form.submit}
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("whatsapp_click", { location: "form", path: selectedPath ?? "none" })}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-sand-light/40 text-sand-light text-sm font-semibold uppercase tracking-wide hover:bg-sand-light/10 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  {c.form.whatsapp}
                </a>
              </div>

              <p className="text-xs text-sand-light/60 text-center pt-2">{c.form.privacy}</p>
            </form>
          </Reveal>
        )}

        {/* Alternate contacts */}
        <Reveal delay={0.15} className="mt-14 pt-10 border-t border-sand-light/20 text-center">
          <p className="text-micro text-sand-light/70 mb-5">{c.altContactTitle}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { location: "alt_contact" })}
              className="inline-flex items-center gap-2 text-sand-light/90 hover:text-sand-light transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 text-sand-light/90 hover:text-sand-light transition-colors"
            >
              <Mail className="w-4 h-4" /> {SITE.email}
            </a>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sand-light/90 hover:text-sand-light transition-colors"
            >
              <Instagram className="w-4 h-4" /> {SITE.instagramHandle}
            </a>
          </div>
          <LocatorStrip tone="light" className="justify-center mt-8 text-sand-light/60" />
        </Reveal>
      </div>
    </section>
  );
};

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}

const Field = ({ id, label, value, onChange, type = "text", required, autoComplete }: FieldProps) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-sand-light/90 mb-2">
      {label}
      {required && <span className="text-sand-light/50"> *</span>}
    </label>
    <input
      id={id}
      type={type}
      value={value}
      required={required}
      autoComplete={autoComplete}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 rounded-lg bg-sand-light/10 border border-sand-light/25 text-sand-light placeholder:text-sand-light/40 focus:outline-none focus:ring-2 focus:ring-sand-light/50"
    />
  </div>
);

export default Invitation;
