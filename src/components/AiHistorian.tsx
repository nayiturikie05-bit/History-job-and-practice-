import React, { useEffect, useState } from "react";
import { BookOpen, Sparkles, Scale, HelpCircle, Calendar, Send } from "lucide-react";
import type { HistorianStructuredResponse, LanguageCode } from "../types/history";
import type { UiDictionary } from "../data/translations";

interface AiHistorianProps {
  t: UiDictionary;
  language: LanguageCode;
  initialPrompt?: string;
  initialContext?: string;
  initialMode?: HistorianMode;
}

export type HistorianMode =
  | "explain"
  | "compare"
  | "timeline"
  | "document"
  | "exam"
  | "interview";

const MODES: { id: HistorianMode; label: string; placeholder: string }[] = [
  {
    id: "explain",
    label: "Explain Event",
    placeholder: "e.g., Explain the economic role of Timbuktu's manuscript trade in the 16th century...",
  },
  {
    id: "compare",
    label: "Compare Periods",
    placeholder: "e.g., Compare state administration in the Kingdom of Rwanda vs. Aksum...",
  },
  {
    id: "timeline",
    label: "Build Timeline",
    placeholder: "e.g., Build a verified timeline of East African iron metallurgy and coastal trade...",
  },
  {
    id: "document",
    label: "Analyze & Translate",
    placeholder: "Paste a historical document excerpt or ask to evaluate source provenance & bias...",
  },
  {
    id: "exam",
    label: "Exam Questions",
    placeholder: "e.g., Generate 3 university-level examination questions on African archival methods...",
  },
  {
    id: "interview",
    label: "Job Interview Prep",
    placeholder: "e.g., Prepare technical interview questions for a Junior Archivist at a national museum...",
  },
];

const QUICK_PROMPTS: { label: string; mode: HistorianMode; prompt: string }[] = [
  {
    label: "Great Lakes Iron Age & Urewe Ceramics",
    mode: "explain",
    prompt:
      "Explain the archaeological significance of Urewe pottery and early ironworking in Rwanda and the Great Lakes region, separating verified radiocarbon evidence from open linguistic hypotheses.",
  },
  {
    label: "Compare Nyanza & Great Zimbabwe",
    mode: "compare",
    prompt:
      "Compare architectural heritage conservation challenges at the King's Palace Museum in Nyanza and Great Zimbabwe National Monument.",
  },
  {
    label: "Junior Archivist Interview Questions",
    mode: "interview",
    prompt:
      "Generate 4 realistic interview questions and model answers for a Junior Archivist applying to the Rwanda Cultural Heritage Academy.",
  },
];

const LANG_NAMES: Record<LanguageCode, string> = {
  en: "English",
  fr: "French",
  rw: "Kinyarwanda",
  sw: "Kiswahili",
};

export const AiHistorian: React.FC<AiHistorianProps> = ({
  t,
  language,
  initialPrompt,
  initialContext,
  initialMode,
}) => {
  const [mode, setMode] = useState<HistorianMode>(initialMode || "explain");
  const [query, setQuery] = useState<string>(initialPrompt || "");
  const [contextText, setContextText] = useState<string>(initialContext || "");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<HistorianStructuredResponse | null>(null);

  useEffect(() => {
    if (initialPrompt) setQuery(initialPrompt);
    if (initialContext !== undefined) setContextText(initialContext);
    if (initialMode) setMode(initialMode);
  }, [initialPrompt, initialContext, initialMode]);

  const activeModeMeta = MODES.find((m) => m.id === mode) || MODES[0];

  const handleConsult = async (e?: React.FormEvent, overridePrompt?: string, overrideMode?: HistorianMode) => {
    if (e) e.preventDefault();
    const targetQuery = (overridePrompt ?? query).trim();
    const targetMode = overrideMode ?? mode;
    if (!targetQuery) return;

    setIsLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/ai/historian", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: targetQuery,
          mode: targetMode,
          language: LANG_NAMES[language],
          context: contextText.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to reach AI Historian.");
      }
      setResult(data as HistorianStructuredResponse);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Request failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-[#DED6C6] pb-5 space-y-1.5">
        <p className="font-mono text-xs uppercase tracking-widest text-[#78350F]">
          Source-Grounded Historical Intelligence
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2040]">
          AI History Assistant &amp; Epistemic Analyzer
        </h1>
        <p className="text-sm text-[#424957] max-w-3xl">
          Every response strictly separates verified historical consensus and primary citations from disputed historiographical interpretations and evidentiary uncertainties.
        </p>
      </div>

      {/* Mode Selector + Query Form */}
      <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap gap-1.5">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                mode === m.id
                  ? "bg-[#0F2040] text-[#FFFFFF]"
                  : "bg-[#EFEAE0] text-[#3C424F] hover:bg-[#E4DDD0]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <form onSubmit={(e) => handleConsult(e)} className="space-y-4">
          <div>
            <label htmlFor="historian-query" className="block text-xs font-semibold text-[#0F2040] mb-1.5">
              Research Query, Document Excerpt, or Career Role
            </label>
            <textarea
              id="historian-query"
              rows={4}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={activeModeMeta.placeholder}
              className="w-full p-4 text-sm bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#1A1D24] focus:outline-none focus:border-[#0F2040]"
              required
            />
          </div>

          {contextText && (
            <div className="p-3 bg-[#F9F7F2] border border-[#E4DDD0] rounded-md text-xs text-[#424957] flex items-start justify-between gap-4">
              <div>
                <strong className="text-[#0F2040]">Attached Archive / Course Context:</strong>{" "}
                {contextText}
              </div>
              <button
                type="button"
                onClick={() => setContextText("")}
                className="text-[#78350F] font-semibold shrink-0"
              >
                Clear
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#5A616E]">Sample inquiries:</span>
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp.label}
                  type="button"
                  onClick={() => {
                    setMode(qp.mode);
                    setQuery(qp.prompt);
                    handleConsult(undefined, qp.prompt, qp.mode);
                  }}
                  className="underline decoration-[#C99A3B] text-[#0F2040] hover:text-[#78350F] text-left"
                >
                  {qp.label}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F2040] text-[#FFFFFF] text-sm font-semibold rounded-md hover:bg-[#193261] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
            >
              <Send className="w-4 h-4" />
              {isLoading ? "Analyzing Sources..." : "Analyze with Citations"}
            </button>
          </div>
        </form>

        {errorMsg && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-md text-xs text-red-900">
            {errorMsg}
          </div>
        )}
      </div>

      {/* Structured Epistemic Response */}
      {isLoading && (
        <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-8 text-sm text-[#424957]">
          Cross-referencing historical periods, primary source provenance, and historiographical consensus...
        </div>
      )}

      {result && !isLoading && (
        <article className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 sm:p-8 space-y-8">
          <div className="border-b border-[#EBE5D8] pb-5 space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-[#78350F]">
              {result.modeLabel} · Output Language: {LANG_NAMES[language]}
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#0F2040]">
              {result.title}
            </h2>
            <p className="text-[15px] text-[#262B35] leading-relaxed max-w-prose">
              {result.executiveSummary}
            </p>
          </div>

          {/* 1. Verified Facts */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-[#0F2040]">
              <BookOpen className="w-4 h-4 text-[#B5892E]" />
              <h3 className="font-serif text-2xl font-semibold">
                {t.verifiedFactsLabel}
              </h3>
            </div>
            <div className="space-y-3">
              {result.verifiedFacts.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#F9F7F2] border border-[#E4DDD0] rounded-md space-y-1"
                >
                  <p className="text-sm text-[#1A1D24] leading-relaxed">
                    {item.statement}
                  </p>
                  <p className="font-mono text-xs text-[#78350F]">
                    Citation: {item.citation}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Disputed Interpretations & 3. Uncertainties */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="border border-[#E4DDD0] rounded-lg p-5 space-y-3">
              <div className="flex items-center gap-2 text-[#0F2040]">
                <Scale className="w-4 h-4 text-[#B5892E]" />
                <h3 className="font-serif text-xl font-semibold">
                  {t.disputedLabel}
                </h3>
              </div>
              {result.disputedInterpretations.length === 0 ? (
                <p className="text-xs text-[#5A616E]">
                  No major historiographical disputes flagged for this narrow query.
                </p>
              ) : (
                <div className="space-y-3">
                  {result.disputedInterpretations.map((deb, idx) => (
                    <div key={idx} className="text-xs space-y-1 pb-3 border-b border-[#F0EBE1] last:border-none last:pb-0">
                      <p className="font-semibold text-[#0F2040]">{deb.debateTopic}</p>
                      <p className="text-[#424957] leading-relaxed">{deb.perspectives}</p>
                      <p className="font-mono text-[11px] text-[#78350F]">
                        Ref: {deb.citation}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="border border-[#E4DDD0] rounded-lg p-5 space-y-3">
              <div className="flex items-center gap-2 text-[#0F2040]">
                <HelpCircle className="w-4 h-4 text-[#78350F]" />
                <h3 className="font-serif text-xl font-semibold">
                  {t.uncertaintiesLabel}
                </h3>
              </div>
              {result.historicalUncertainties.length === 0 ? (
                <p className="text-xs text-[#5A616E]">
                  Primary documentary record is relatively continuous for the requested scope.
                </p>
              ) : (
                <ul className="space-y-2 text-xs text-[#424957] leading-relaxed">
                  {result.historicalUncertainties.map((unc, idx) => (
                    <li key={idx}>• {unc}</li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          {/* 4. Timeline Markers */}
          {result.timelineMarkers.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-[#0F2040]">
                <Calendar className="w-4 h-4 text-[#B5892E]" />
                <h3 className="font-serif text-xl font-semibold">
                  Chronological Anchors
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {result.timelineMarkers.map((tm, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-[#F9F7F2] border border-[#E4DDD0] rounded-md space-y-1"
                  >
                    <p className="font-mono text-xs font-semibold text-[#78350F] tabular-nums">
                      {tm.dateLabel}
                    </p>
                    <p className="text-xs text-[#1A1D24] leading-relaxed">
                      {tm.event}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 5. Practical Career Link & Sources */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-[#EBE5D8] text-xs">
            <div>
              <p className="font-mono uppercase tracking-wider text-[#78350F] mb-1.5">
                Practical Career &amp; Archival Application
              </p>
              <p className="text-[#262B35] leading-relaxed">
                {result.practicalApplication}
              </p>
            </div>
            <div>
              <p className="font-mono uppercase tracking-wider text-[#78350F] mb-1.5">
                Consulted Reference Bibliography
              </p>
              <ul className="space-y-1 text-[#424957]">
                {result.sources.map((src, idx) => (
                  <li key={idx}>
                    • {src.reference} <span className="text-[#78350F]">({src.sourceType})</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      )}
    </div>
  );
};
