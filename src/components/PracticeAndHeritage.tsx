import React, { useState } from "react";
import { CheckCircle2, Compass, Layers, MapPin, Send, Award } from "lucide-react";
import type { PracticeEvaluationResponse } from "../types/history";
import { HERITAGE_SITES, PRACTICE_SCENARIOS } from "../data/platformData";

interface PracticeAndHeritageProps {
  completedPracticeIds: string[];
  onCompletePractice: (scenarioId: string) => void;
}

const PERIOD_OPTIONS = [
  "Early Iron Age (c. 400 BCE–600 CE)",
  "Late Iron Age (c. 1200–1700 CE)",
  "19th-Century Trade Horizon",
];

export const PracticeAndHeritage: React.FC<PracticeAndHeritageProps> = ({
  completedPracticeIds,
  onCompletePractice,
}) => {
  const [activeTab, setActiveTab] = useState<"practice" | "heritage">("practice");
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    PRACTICE_SCENARIOS[0].id
  );
  const [submissionText, setSubmissionText] = useState<string>("");
  const [strataMatches, setStrataMatches] = useState<Record<string, string>>({});
  const [strataFeedback, setStrataFeedback] = useState<string | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evalError, setEvalError] = useState<string | null>(null);
  const [evalResult, setEvalResult] = useState<PracticeEvaluationResponse | null>(null);

  // Heritage state
  const [selectedSiteId, setSelectedSiteId] = useState<string>(HERITAGE_SITES[0].id);
  const [activeStopIndex, setActiveStopIndex] = useState<number>(0);

  const scenario =
    PRACTICE_SCENARIOS.find((s) => s.id === selectedScenarioId) ||
    PRACTICE_SCENARIOS[0];
  const heritageSite =
    HERITAGE_SITES.find((h) => h.id === selectedSiteId) || HERITAGE_SITES[0];

  const handleSelectScenario = (id: string) => {
    setSelectedScenarioId(id);
    setSubmissionText("");
    setEvalResult(null);
    setEvalError(null);
    setStrataFeedback(null);
  };

  const handleCheckStratigraphy = () => {
    if (!scenario.interactiveStratigraphy) return;
    let correctCount = 0;
    scenario.interactiveStratigraphy.forEach((row) => {
      if (strataMatches[row.layer] === row.correctPeriod) {
        correctCount += 1;
      }
    });
    if (correctCount === scenario.interactiveStratigraphy.length) {
      setStrataFeedback(
        "All 3 strata correctly sequenced from Early Iron Age (basal Stratum III) through Late Iron Age (Stratum II) to 19th-Century Trade Horizon (Stratum I)."
      );
    } else {
      setStrataFeedback(
        `${correctCount} of ${scenario.interactiveStratigraphy.length} strata matched. Remember the Law of Superposition: undisturbed deeper layers predate upper layers, and Urewe rims mark the Early Iron Age.`
      );
    }
  };

  const handleSubmitPractice = async (e: React.FormEvent) => {
    e.preventDefault();
    setEvalError(null);
    setEvalResult(null);
    setIsEvaluating(true);

    try {
      const response = await fetch("/api/ai/evaluate-practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenarioTitle: scenario.title,
          roleContext: scenario.careerAlignment,
          rubricCriteria: scenario.evaluationCriteria,
          submission: submissionText,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Evaluation request failed.");
      }
      setEvalResult(data as PracticeEvaluationResponse);
      if (data.scorePercent >= 60) {
        onCompletePractice(scenario.id);
      }
    } catch (err) {
      setEvalError(err instanceof Error ? err.message : "Unable to grade submission.");
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DED6C6] pb-5">
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-widest text-[#78350F]">
            Practical Training &amp; Heritage Conservation
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2040]">
            Fieldwork Simulations &amp; Cultural Heritage Tours
          </h1>
          <p className="text-sm text-[#424957] max-w-2xl">
            Build operational competence in stratigraphic archaeology, ISAD(G) archival cataloguing, museum curation, oral history interviewing, and heritage site interpretation.
          </p>
        </div>

        <div className="inline-flex bg-[#EFEAE0] p-1 rounded-md">
          <button
            type="button"
            onClick={() => setActiveTab("practice")}
            className={`px-4 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
              activeTab === "practice"
                ? "bg-[#0F2040] text-[#FFFFFF]"
                : "text-[#475061] hover:text-[#0F2040]"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Practical Training Lab
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("heritage")}
            className={`px-4 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
              activeTab === "heritage"
                ? "bg-[#0F2040] text-[#FFFFFF]"
                : "text-[#475061] hover:text-[#0F2040]"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            Museum &amp; Heritage Sites
          </button>
        </div>
      </div>

      {activeTab === "practice" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Scenario Selector */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="rounded-lg overflow-hidden border border-[#E4DDD0] bg-[#FFFFFF]">
              <img
                src="/src/assets/images/practice_archaeology_field_1797571969676.jpg"
                alt="Archaeological stratigraphic trench grid with compass, field notebook, and pottery sherds"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-4 text-xs text-[#5A616E]">
                Fig. 02 · Highland Stratigraphic Trench &amp; Context Recording
              </div>
            </div>

            <div className="space-y-3">
              {PRACTICE_SCENARIOS.map((item) => {
                const selected = item.id === scenario.id;
                const done = completedPracticeIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectScenario(item.id)}
                    className={`w-full text-left p-4 rounded-lg border transition-colors space-y-1.5 ${
                      selected
                        ? "bg-[#0F2040] text-[#FFFFFF] border-[#0F2040]"
                        : "bg-[#FFFFFF] text-[#1A1D24] border-[#E4DDD0] hover:border-[#B5892E]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className={selected ? "text-[#DFB65C]" : "text-[#78350F]"}>
                        {item.code} · {item.difficulty}
                      </span>
                      {done && (
                        <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-sans font-semibold">
                          <CheckCircle2 className="w-3 h-3" /> Completed
                        </span>
                      )}
                    </div>
                    <h2 className="font-serif text-lg font-semibold leading-snug">
                      {item.title}
                    </h2>
                    <p
                      className={`text-xs ${
                        selected ? "text-[#D9E0EC]" : "text-[#5A616E]"
                      }`}
                    >
                      {item.careerAlignment} · {item.durationMinutes} min
                    </p>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Active Simulation Workspace */}
          <section className="lg:col-span-8 bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 sm:p-8 space-y-6">
            <div className="border-b border-[#EBE5D8] pb-4 space-y-2">
              <p className="font-mono text-xs text-[#78350F]">
                {scenario.code} · Career Alignment: {scenario.careerAlignment}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2040]">
                {scenario.title}
              </h2>
              <p className="text-sm text-[#262B35] leading-relaxed">
                {scenario.instructions}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#F9F7F2] border border-[#E4DDD0] rounded-md p-4 space-y-2">
                <h3 className="font-mono uppercase tracking-wider text-[#78350F]">
                  Learning Objectives
                </h3>
                <ul className="space-y-1.5 text-[#262B35]">
                  {scenario.learningObjectives.map((obj, idx) => (
                    <li key={idx}>• {obj}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#F9F7F2] border border-[#E4DDD0] rounded-md p-4 space-y-2">
                <h3 className="font-mono uppercase tracking-wider text-[#78350F]">
                  Evaluation Rubric Criteria
                </h3>
                <ul className="space-y-1.5 text-[#262B35]">
                  {scenario.evaluationCriteria.map((crit, idx) => (
                    <li key={idx}>• {crit}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 bg-[#F4EFE4] border border-[#DDD4C2] rounded-md text-sm text-[#1A1D24]">
              <strong className="text-[#0F2040]">Field / Collection Brief:</strong>{" "}
              {scenario.artifactOrBrief}
            </div>

            {/* Interactive Stratigraphy Table for Archaeology Scenario */}
            {scenario.interactiveStratigraphy && (
              <div className="border border-[#E4DDD0] rounded-lg p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-semibold text-[#0F2040]">
                    Interactive Trench B2 Stratigraphic Sequencing
                  </h3>
                  <button
                    type="button"
                    onClick={handleCheckStratigraphy}
                    className="px-3.5 py-1.5 text-xs font-semibold bg-[#B5892E] text-[#FFFFFF] rounded hover:bg-[#C99A3B]"
                  >
                    Verify Sequence
                  </button>
                </div>

                <div className="space-y-3">
                  {scenario.interactiveStratigraphy.map((row) => (
                    <div
                      key={row.layer}
                      className="p-4 bg-[#F9F7F2] border border-[#E4DDD0] rounded-md grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                    >
                      <div className="md:col-span-7 space-y-1">
                        <p className="font-mono text-xs font-semibold text-[#0F2040] tabular-nums">
                          {row.layer} · Depth {row.depthCm}
                        </p>
                        <p className="text-xs text-[#424957]">
                          Matrix: {row.soilDescription}
                        </p>
                        <p className="text-xs text-[#78350F]">
                          Finds: {row.finds}
                        </p>
                      </div>
                      <div className="md:col-span-5">
                        <select
                          aria-label={`Horizon for ${row.layer}`}
                          value={strataMatches[row.layer] || ""}
                          onChange={(e) =>
                            setStrataMatches((prev) => ({
                              ...prev,
                              [row.layer]: e.target.value,
                            }))
                          }
                          className="w-full px-3 py-2 text-xs bg-[#FFFFFF] border border-[#D6CEBE] rounded-md text-[#0F2040]"
                        >
                          <option value="">Assign chronological horizon...</option>
                          {PERIOD_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))}
                </div>

                {strataFeedback && (
                  <p className="text-xs font-medium text-[#0F2040] bg-[#EFEAE0] p-3 rounded-md">
                    {strataFeedback}
                  </p>
                )}
              </div>
            )}

            {/* Submission Form */}
            <form onSubmit={handleSubmitPractice} className="space-y-4">
              <div>
                <label
                  htmlFor="practice-submission"
                  className="block text-sm font-semibold text-[#0F2040] mb-1.5"
                >
                  {scenario.sampleFields[0].label}
                </label>
                <textarea
                  id="practice-submission"
                  rows={6}
                  value={submissionText}
                  onChange={(e) => setSubmissionText(e.target.value)}
                  placeholder={scenario.sampleFields[0].placeholder}
                  className="w-full p-4 text-sm bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#1A1D24] focus:outline-none focus:border-[#0F2040]"
                  required
                />
              </div>

              {evalError && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-md text-xs text-red-900">
                  {evalError}
                </div>
              )}

              <div className="flex items-center justify-between gap-4">
                <p className="text-xs text-[#5A616E]">
                  Evaluated against the scenario rubric by the Practical Assessment Engine.
                </p>
                <button
                  type="submit"
                  disabled={isEvaluating || submissionText.trim().length < 15}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F2040] text-[#FFFFFF] text-sm font-semibold rounded-md hover:bg-[#193261] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <Send className="w-4 h-4" />
                  {isEvaluating ? "Evaluating Submission..." : "Submit for Rubric Feedback"}
                </button>
              </div>
            </form>

            {evalResult && (
              <div className="border border-[#C99A3B] bg-[#F9F7F2] rounded-lg p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DED6C6] pb-3">
                  <div className="flex items-center gap-2 text-[#0F2040]">
                    <Award className="w-5 h-5 text-[#B5892E]" />
                    <h3 className="font-serif text-xl font-semibold">
                      Assessment Feedback · {evalResult.readinessLevel}
                    </h3>
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#0F2040] tabular-nums">
                    Score: {evalResult.scorePercent}%
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="font-semibold text-emerald-900 mb-1.5">
                      Observed Strengths
                    </p>
                    <ul className="space-y-1 text-[#262B35]">
                      {evalResult.strengths.map((s, idx) => (
                        <li key={idx}>• {s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-[#78350F] mb-1.5">
                      Recommended Refinements
                    </p>
                    <ul className="space-y-1 text-[#262B35]">
                      {evalResult.improvements.map((imp, idx) => (
                        <li key={idx}>• {imp}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="text-xs text-[#424957] pt-3 border-t border-[#DED6C6]">
                  <strong className="text-[#0F2040]">Professional Guidance:</strong>{" "}
                  {evalResult.archivalGuidance}
                </p>
              </div>
            )}
          </section>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Heritage Site Selector */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="rounded-lg overflow-hidden border border-[#E4DDD0] bg-[#FFFFFF]">
              <img
                src="/src/assets/images/heritage_cultural_tour_1797571968439.jpg"
                alt="Heritage tour specialist interpreting carved columns and bronze historical inscriptions"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-4 text-xs text-[#5A616E]">
                Fig. 03 · Cultural Heritage Interpretation &amp; Guided Tourism
              </div>
            </div>

            <div className="space-y-3">
              {HERITAGE_SITES.map((site) => {
                const selected = site.id === heritageSite.id;
                return (
                  <button
                    key={site.id}
                    type="button"
                    onClick={() => {
                      setSelectedSiteId(site.id);
                      setActiveStopIndex(0);
                    }}
                    className={`w-full text-left p-4 rounded-lg border transition-colors space-y-1.5 ${
                      selected
                        ? "bg-[#0F2040] text-[#FFFFFF] border-[#0F2040]"
                        : "bg-[#FFFFFF] text-[#1A1D24] border-[#E4DDD0] hover:border-[#B5892E]"
                    }`}
                  >
                    <p
                      className={`font-mono text-xs ${
                        selected ? "text-[#DFB65C]" : "text-[#78350F]"
                      }`}
                    >
                      {site.country} · {site.era}
                    </p>
                    <h2 className="font-serif text-lg font-semibold leading-snug">
                      {site.name}
                    </h2>
                    <p
                      className={`text-xs ${
                        selected ? "text-[#D9E0EC]" : "text-[#5A616E]"
                      }`}
                    >
                      {site.location}
                    </p>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Virtual Tour & Conservation Workspace */}
          <section className="lg:col-span-8 bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 sm:p-8 space-y-6">
            <div className="border-b border-[#EBE5D8] pb-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-[#78350F]">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {heritageSite.location}, {heritageSite.country} · {heritageSite.unescoOrNationalStatus}
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2040]">
                {heritageSite.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#F9F7F2] border border-[#E4DDD0] rounded-md p-4 space-y-1.5">
                <p className="font-mono uppercase tracking-wider text-[#78350F]">
                  Conservation Priority
                </p>
                <p className="text-[#262B35] leading-relaxed">
                  {heritageSite.conservationPriority}
                </p>
              </div>
              <div className="bg-[#F9F7F2] border border-[#E4DDD0] rounded-md p-4 space-y-1.5">
                <p className="font-mono uppercase tracking-wider text-[#78350F]">
                  Tour-Guide Training Focus
                </p>
                <p className="text-[#262B35] leading-relaxed">
                  {heritageSite.tourGuideTrainingFocus}
                </p>
              </div>
            </div>

            {/* Virtual Tour Stops */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-semibold text-[#0F2040]">
                  Virtual Heritage Tour &amp; Guide Script
                </h3>
                <span className="font-mono text-xs text-[#5A616E] tabular-nums">
                  {activeStopIndex + 1} / {heritageSite.virtualTourStops.length} Stops
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {heritageSite.virtualTourStops.map((stop, idx) => (
                  <button
                    key={stop.stopNumber}
                    type="button"
                    onClick={() => setActiveStopIndex(idx)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                      activeStopIndex === idx
                        ? "bg-[#0F2040] text-[#FFFFFF]"
                        : "bg-[#EFEAE0] text-[#3C424F] hover:bg-[#E4DDD0]"
                    }`}
                  >
                    {stop.stopNumber}: {stop.title}
                  </button>
                ))}
              </div>

              {heritageSite.virtualTourStops[activeStopIndex] && (
                <div className="p-6 bg-[#F9F7F2] border border-[#E4DDD0] rounded-lg space-y-2">
                  <p className="font-mono text-xs text-[#78350F]">
                    {heritageSite.virtualTourStops[activeStopIndex].stopNumber}
                  </p>
                  <h4 className="font-serif text-2xl font-semibold text-[#0F2040]">
                    {heritageSite.virtualTourStops[activeStopIndex].title}
                  </h4>
                  <p className="text-[15px] text-[#262B35] leading-relaxed max-w-prose">
                    {heritageSite.virtualTourStops[activeStopIndex].interpretationScript}
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
