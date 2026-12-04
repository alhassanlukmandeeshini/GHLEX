import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { cn } from "@/utils/cn";
import { classify } from "@/data/classifier";
import { DOMAINS, getDomain } from "@/data/legalDomains";
import { CONTACTS } from "@/data/contacts";
import type { ClassificationResult, DomainId, LegalDomain } from "@/lib/types";
import { useLanguage } from "@/context/LanguageContext";
import { downloadPDF, shareWhatsApp } from "@/utils/export";
import { Container, SectionHeading, StarIcon } from "@/components/ui";

const CHIPS: { id: DomainId; text: string }[] = DOMAINS.map((d) => ({
  id: d.id,
  text: d.examples[0],
}));

export function Assistant() {
  const [params, setParams] = useSearchParams();
  const { lang } = useLanguage();
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ClassificationResult | null>(null);
  const [override, setOverride] = useState<DomainId | null>(null);
  const [hasRun, setHasRun] = useState(false);

  // Allow deep-linking from domain cards: /assistant?domain=labour
  useEffect(() => {
    const d = params.get("domain") as DomainId | null;
    if (d && getDomain(d)) {
      const dom = getDomain(d);
      setText(dom.examples[0]);
      setResult({
        primary: dom,
        confidence: 96,
        matchedKeywords: [],
        runnersUp: [],
        language: "english",
        rawText: dom.examples[0],
      });
      setOverride(dom.id);
      setHasRun(true);
    }
  }, [params]);

  const handleAnalyze = () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    setOverride(null);
    // Simulated NLP processing time
    window.setTimeout(() => {
      const res = classify(text);
      setResult(res);
      setHasRun(true);
      setLoading(false);
    }, 850);
  };

  const displayDomain: LegalDomain | null = override
    ? getDomain(override)
    : result?.primary ?? null;

  const reset = () => {
    setResult(null);
    setHasRun(false);
    setOverride(null);
    setText("");
    setParams({}, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-dotgrid-dark">
      <Container className="py-12 sm:py-16">
        <SectionHeading
          eyebrow="Legal Rights Assistant"
          title={
            <>
              Describe your situation.{" "}
              <span className="text-jade-600">Know your rights.</span>
            </>
          }
          subtitle="Type your problem in your own words in English. GHlex reads it, identifies the area of Ghanaian law, and explains your rights and next steps in plain language."
        />

        {/* Input card */}
        <div className="mx-auto mt-10 max-w-3xl">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft sm:p-7">
            <label htmlFor="situation" className="block text-sm font-semibold text-slate-700">
              What happened to you?
            </label>
            <textarea
              id="situation"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleAnalyze();
              }}
              rows={5}
              placeholder="e.g. My landlord locked my room and seized my things because I was one week late on rent…"
              className="mt-3 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] text-slate-800 placeholder:text-slate-400 focus:border-jade-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-jade-500/30"
            />

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-400">Try:</span>
              {CHIPS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setText(c.text)}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-jade-400 hover:bg-jade-50 hover:text-jade-700"
                >
                  {c.text.length > 42 ? c.text.slice(0, 42) + "…" : c.text}
                </button>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-400">
                Tip: press{" "}
                <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold">
                  ⌘/Ctrl + Enter
                </kbd>{" "}
                to analyze.
              </p>
              <div className="flex gap-2">
                {hasRun && (
                  <button
                    onClick={reset}
                    className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                  >
                    Start over
                  </button>
                )}
                <button
                  onClick={handleAnalyze}
                  disabled={loading || !text.trim()}
                  className="inline-flex items-center gap-2 rounded-full bg-jade-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-jade-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Spinner /> Analyzing…
                    </>
                  ) : (
                    <>
                      <StarIcon className="h-4 w-4 text-gold-300" />
                      Get My Rights
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="mx-auto mt-8 max-w-3xl space-y-4">
            <div className="h-24 rounded-2xl shimmer" />
            <div className="h-40 rounded-2xl shimmer" />
            <div className="h-32 rounded-2xl shimmer" />
          </div>
        )}

        {/* Results */}
        {!loading && hasRun && result && (
          <Results
            result={result}
            displayDomain={displayDomain}
            lang={lang}
            manual={override !== null}
            onPick={(id) => setOverride(id)}
          />
        )}
      </Container>
    </div>
  );
}

function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}

function Results({
  result,
  displayDomain,
  lang,
  manual,
  onPick,
}: {
  result: ClassificationResult;
  displayDomain: LegalDomain | null;
  lang: "english" | "twi";
  manual: boolean;
  onPick: (id: DomainId) => void;
}) {
  // No confident match
  if (!displayDomain) {
    return (
      <div className="mx-auto mt-8 max-w-3xl animate-fade-up rounded-3xl border border-amber-200 bg-amber-50 p-7 text-center">
        <div className="text-4xl">🔍</div>
        <h3 className="mt-3 text-xl font-bold text-slate-900">
          We could not match a specific area of law
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Try adding more detail, or pick the topic that is closest to your situation below.
        </p>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {DOMAINS.map((d) => (
            <button
              key={d.id}
              onClick={() => onPick(d.id)}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-left transition hover:border-jade-400 hover:shadow-sm"
            >
              <span className="text-2xl">{d.icon}</span>
              <span>
                <span className="block text-sm font-bold text-slate-800">{d.title}</span>
                <span className="block text-xs text-slate-500">{d.short}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const t = displayDomain.theme;
  const rights = displayDomain.rights;
  const steps = displayDomain.steps;

  return (
    <div className="mx-auto mt-8 max-w-3xl animate-fade-up space-y-5">
      {/* Verdict banner */}
      <div className={cn("rounded-3xl bg-gradient-to-br p-[1.5px] shadow-soft", t.gradient)}>
        <div className="rounded-[22px] bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-2xl", t.bgSoft)}>
                {displayDomain.icon}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide", t.chip)}>
                    Matched area
                  </span>
                  {manual && (
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-500">
                      Manually selected
                    </span>
                  )}
                </div>
                <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
                  {displayDomain.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-500">
                  {displayDomain.short}
                </p>
              </div>
            </div>
            {manual ? (
              <div className="w-full max-w-[170px] shrink-0 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
                <span className="text-2xl">👆</span>
                <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  Selected topic
                </p>
              </div>
            ) : (
              <ConfidenceMeter value={result.confidence} />
            )}
          </div>

          <div className={cn("mt-4 flex items-center gap-2 rounded-xl border px-3 py-2", t.border, t.bgSoft)}>
            <span className="text-base">📖</span>
            <p className="text-sm font-semibold text-slate-700">
              {displayDomain.statuteFull}
            </p>
          </div>

          {result.matchedKeywords.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-400">Matched terms:</span>
              {result.matchedKeywords.slice(0, 8).map((k) => (
                <span key={k} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">
                  {k}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Runner-ups switch */}
      {result.runnersUp.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold text-slate-500">Also relevant:</span>
          {result.runnersUp.map((r) => (
            <button
              key={r.domain.id}
              onClick={() => onPick(r.domain.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition hover:shadow-sm",
                displayDomain.id === r.domain.id
                  ? cn(r.domain.theme.border, r.domain.theme.chip)
                  : "border-slate-200 text-slate-600 hover:border-slate-300"
              )}
            >
              {r.domain.icon} {r.domain.title}
            </button>
          ))}
        </div>
      )}

      <p className="rounded-xl bg-jade-50 px-4 py-2 text-xs text-jade-800 ring-1 ring-jade-100">
        🗣️ All guidance below is presented in clear English.
      </p>

      {/* Rights */}
      <Card tone="rights" theme={t}>
        <CardTitle icon="🛡️" theme={t}>
          Your Rights
        </CardTitle>
        <ul className="mt-4 space-y-3">
          {rights.map((r, i) => (
            <li key={i} className="flex gap-3">
              <span className={cn("mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white", t.bg)}>
                {i + 1}
              </span>
              <span className="text-[15px] leading-relaxed text-slate-700">{r}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Steps */}
      <Card tone="steps" theme={t}>
        <CardTitle icon="🧭" theme={t}>
          Practical Next Steps
        </CardTitle>
        <ol className="mt-4 space-y-3">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className={cn("mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg text-xs font-bold text-white", t.bg)}>
                {i + 1}
              </span>
              <span className="text-[15px] leading-relaxed text-slate-700">{s}</span>
            </li>
          ))}
        </ol>
      </Card>

      {/* Referrals */}
      <Card tone="help" theme={t}>
        <CardTitle icon="🤝" theme={t}>
          Where to Get Free Help
        </CardTitle>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {displayDomain.referrals.map((ref) => {
            const c = CONTACTS[ref.contactId];
            if (!c) return null;
            return (
              <div key={ref.contactId} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
                <div className="flex items-start justify-between gap-2">
                  <h5 className="text-sm font-bold text-slate-900">{c.short}</h5>
                  {c.free && (
                    <span className="rounded-full bg-jade-100 px-2 py-0.5 text-[10px] font-bold uppercase text-jade-700">
                      Free
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-500">{c.role}</p>
                <div className="mt-3 space-y-1.5 text-xs">
                  {c.phone && (
                    <a href={`tel:${c.tel ?? c.phone}`} className="flex items-center gap-1.5 font-semibold text-jade-700 hover:underline">
                      📞 {c.phone}
                    </a>
                  )}
                  {c.email && (
                    <a href={`mailto:${c.email}`} className="flex items-center gap-1.5 text-slate-600 hover:underline">
                      ✉️ {c.email}
                    </a>
                  )}
                  {c.address && (
                    <p className="flex items-start gap-1.5 text-slate-500">
                      <span>📍</span> {c.address}
                    </p>
                  )}
                  {c.hours && (
                    <p className="flex items-center gap-1.5 text-slate-500">
                      <span>🕒</span> {c.hours}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Export bar */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="text-sm font-bold text-slate-900">Save your summary</h4>
            <p className="text-xs text-slate-500">Take it with you or send it to someone you trust.</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => downloadPDF(displayDomain, lang, result.rawText)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              ⬇️ Download PDF
            </button>
            <button
              onClick={() => shareWhatsApp(displayDomain, lang, result.rawText)}
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-bold text-white transition hover:brightness-105"
            >
              <WhatsAppIcon /> WhatsApp
            </button>
          </div>
        </div>
      </div>

      <p className="px-2 text-center text-xs text-slate-400">
        ⚠️ This is general legal information, not legal advice. For your specific case, please speak
        to a qualified lawyer or a legal-aid office.
      </p>
    </div>
  );
}

function ConfidenceMeter({ value }: { value: number }) {
  const label =
    value >= 80 ? "High confidence" : value >= 60 ? "Likely match" : "Possible match";
  const color =
    value >= 80 ? "bg-jade-500" : value >= 60 ? "bg-gold-500" : "bg-amber-500";
  return (
    <div className="w-full max-w-[180px] shrink-0 sm:w-auto">
      <div className="flex items-end justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          Confidence
        </span>
        <span className="font-display text-lg font-extrabold text-slate-900">{value}%</span>
      </div>
      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div className={cn("h-full rounded-full transition-all", color)} style={{ width: `${value}%` }} />
      </div>
      <span className="mt-1 block text-right text-[11px] font-medium text-slate-400">{label}</span>
    </div>
  );
}

function Card({
  children,
  theme,
}: {
  children: React.ReactNode;
  tone: "rights" | "steps" | "help";
  theme: LegalDomain["theme"];
}) {
  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
      <div className={cn("h-1.5 w-full bg-gradient-to-r", theme.gradient)} />
      <div className="p-6 sm:p-7">{children}</div>
    </section>
  );
}

function CardTitle({
  children,
  icon,
  theme,
}: {
  children: React.ReactNode;
  icon: string;
  theme: LegalDomain["theme"];
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className={cn("grid h-9 w-9 place-items-center rounded-xl text-lg", theme.bgSoft)}>
        {icon}
      </span>
      <h4 className="text-lg font-extrabold text-slate-900">{children}</h4>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.515 5.26l-.999 3.648 3.973-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}
