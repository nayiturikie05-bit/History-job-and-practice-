import React, { useState } from "react";
import { Copy, Check, Plus, Sparkles, BookMarked, Calendar } from "lucide-react";
import type { ArchiveDocument, TimelineEvent } from "../types/history";
import { ARCHIVE_DOCUMENTS, TIMELINE_EVENTS } from "../data/platformData";

interface TimelineAndResearchLabProps {
  customTimelineEvents: TimelineEvent[];
  onAddTimelineEvent: (event: TimelineEvent) => void;
  onAnalyzeWithAi: (prompt: string, context: string) => void;
}

export const TimelineAndResearchLab: React.FC<TimelineAndResearchLabProps> = ({
  customTimelineEvents,
  onAddTimelineEvent,
  onAnalyzeWithAi,
}) => {
  const [activeMode, setActiveMode] = useState<"timeline" | "archives">("timeline");
  const [eraFilter, setEraFilter] = useState<string>("All");
  const [regionFilter, setRegionFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Custom timeline builder state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newYearSort, setNewYearSort] = useState("1990");
  const [newDateDisplay, setNewDateDisplay] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newSummary, setNewSummary] = useState("");
  const [newCitation, setNewCitation] = useState("");

  // Archives & Source Comparator state
  const [primaryDocId, setPrimaryDocId] = useState<string>(ARCHIVE_DOCUMENTS[0].id);
  const [compareDocId, setCompareDocId] = useState<string>(ARCHIVE_DOCUMENTS[2].id);
  const [citationStyle, setCitationStyle] = useState<"chicago" | "apa">("chicago");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const allTimelineEvents = [...TIMELINE_EVENTS, ...customTimelineEvents].sort(
    (a, b) => a.yearSort - b.yearSort
  );

  const filteredTimeline = allTimelineEvents.filter((ev) => {
    const matchEra = eraFilter === "All" || ev.era === eraFilter;
    const matchRegion = regionFilter === "All" || ev.region === regionFilter;
    const matchText =
      !searchQuery.trim() ||
      ev.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchEra && matchRegion && matchText;
  });

  const filteredArchives = ARCHIVE_DOCUMENTS.filter(
    (d) =>
      !searchQuery.trim() ||
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.accessionNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.origin.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedDoc: ArchiveDocument =
    ARCHIVE_DOCUMENTS.find((d) => d.id === primaryDocId) || ARCHIVE_DOCUMENTS[0];
  const comparedDoc: ArchiveDocument =
    ARCHIVE_DOCUMENTS.find((d) => d.id === compareDocId) || ARCHIVE_DOCUMENTS[1];

  const handleCopyCitation = (doc: ArchiveDocument) => {
    const text = citationStyle === "chicago" ? doc.citationChicago : doc.citationApa;
    navigator.clipboard?.writeText(text);
    setCopiedId(doc.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleCreateTimelineNode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDateDisplay.trim()) return;
    onAddTimelineEvent({
      id: `custom-${Date.now()}`,
      yearSort: Number(newYearSort) || 2000,
      dateDisplay: newDateDisplay.trim(),
      era: "Contemporary",
      region: "Rwanda & East Africa",
      title: newTitle.trim(),
      summary: newSummary.trim() || "Scholar-contributed chronological study entry.",
      verifiedConsensus: "User research entry — requires secondary archive corroboration.",
      historiographicalDebate: "Open for comparative peer review.",
      archiveCitation: newCitation.trim() || "Personal Research Notebook",
    });
    setNewDateDisplay("");
    setNewTitle("");
    setNewSummary("");
    setNewCitation("");
    setShowAddForm(false);
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DED6C6] pb-5">
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-widest text-[#78350F]">
            World Timeline &amp; Historical Research Laboratory
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2040]">
            Chronology, Digital Archives &amp; Source Comparison
          </h1>
          <p className="text-sm text-[#424957] max-w-2xl">
            Search verified records, inspect primary versus secondary sources side by side, export academic citations, and contribute research entries to your timeline.
          </p>
        </div>

        {/* Mode Switch */}
        <div className="inline-flex bg-[#EFEAE0] p-1 rounded-md">
          <button
            type="button"
            onClick={() => setActiveMode("timeline")}
            className={`px-4 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
              activeMode === "timeline"
                ? "bg-[#0F2040] text-[#FFFFFF]"
                : "text-[#475061] hover:text-[#0F2040]"
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            Interactive Timeline
          </button>
          <button
            type="button"
            onClick={() => setActiveMode("archives")}
            className={`px-4 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
              activeMode === "archives"
                ? "bg-[#0F2040] text-[#FFFFFF]"
                : "text-[#475061] hover:text-[#0F2040]"
            }`}
          >
            <BookMarked className="w-3.5 h-3.5" />
            Digital Archives &amp; Comparator
          </button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-4 flex flex-wrap items-center justify-between gap-4">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={
            activeMode === "timeline"
              ? "Search timeline events, dynasties, treaties..."
              : "Search archival accession codes, titles, or repositories..."
          }
          className="flex-1 min-w-[240px] px-3.5 py-2 text-sm bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#1A1D24] focus:outline-none focus:border-[#0F2040]"
        />

        {activeMode === "timeline" && (
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by Era"
              value={eraFilter}
              onChange={(e) => setEraFilter(e.target.value)}
              className="px-3 py-2 text-xs font-medium bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#0F2040]"
            >
              <option value="All">All Eras</option>
              <option value="Ancient">Ancient</option>
              <option value="Medieval & Pre-Colonial">Medieval &amp; Pre-Colonial</option>
              <option value="Early Modern">Early Modern</option>
              <option value="Modern">Modern</option>
              <option value="Contemporary">Contemporary</option>
            </select>

            <select
              aria-label="Filter by Region"
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="px-3 py-2 text-xs font-medium bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#0F2040]"
            >
              <option value="All">All Regions</option>
              <option value="Rwanda & East Africa">Rwanda &amp; East Africa</option>
              <option value="Africa">Africa</option>
              <option value="Global">Global</option>
            </select>

            <button
              type="button"
              onClick={() => setShowAddForm((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#B5892E] text-[#FFFFFF] rounded-md hover:bg-[#C99A3B] whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Research Node
            </button>
          </div>
        )}
      </div>

      {activeMode === "timeline" ? (
        <div className="space-y-6">
          {showAddForm && (
            <form
              onSubmit={handleCreateTimelineNode}
              className="bg-[#FFFFFF] border border-[#C99A3B] rounded-lg p-6 grid grid-cols-1 md:grid-cols-4 gap-4"
            >
              <div>
                <label className="block text-xs font-medium text-[#424957] mb-1">
                  Sort Year (numeric)
                </label>
                <input
                  type="number"
                  value={newYearSort}
                  onChange={(e) => setNewYearSort(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#424957] mb-1">
                  Display Date
                </label>
                <input
                  type="text"
                  value={newDateDisplay}
                  onChange={(e) => setNewDateDisplay(e.target.value)}
                  placeholder="e.g. 1994 or c. 1650"
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-[#424957] mb-1">
                  Event Title
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Establishment of National Archival Repository"
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-[#424957] mb-1">
                  Brief Summary
                </label>
                <input
                  type="text"
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Core historical significance..."
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#424957] mb-1">
                  Source Citation
                </label>
                <input
                  type="text"
                  value={newCitation}
                  onChange={(e) => setNewCitation(e.target.value)}
                  placeholder="Archive box / monograph"
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full px-4 py-2 text-xs font-semibold bg-[#0F2040] text-[#FFFFFF] rounded-md hover:bg-[#193261]"
                >
                  Save to Timeline
                </button>
              </div>
            </form>
          )}

          {/* Chronological Timeline List */}
          <div className="space-y-4">
            {filteredTimeline.map((ev) => (
              <article
                key={ev.id}
                className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-3 space-y-1">
                  <p className="font-mono text-base font-medium text-[#0F2040] tabular-nums">
                    {ev.dateDisplay}
                  </p>
                  <p className="text-xs text-[#78350F]">
                    {ev.era} · {ev.region}
                  </p>
                </div>

                <div className="lg:col-span-9 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h2 className="font-serif text-2xl font-semibold text-[#0F2040]">
                      {ev.title}
                    </h2>
                    <button
                      type="button"
                      onClick={() =>
                        onAnalyzeWithAi(
                          `Provide a deep source-grounded analysis and chronological context for: ${ev.title} (${ev.dateDisplay})`,
                          ev.summary
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#78350F] hover:text-[#0F2040] whitespace-nowrap shrink-0"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Examine in AI Historian
                    </button>
                  </div>

                  <p className="text-sm text-[#262B35] leading-relaxed">
                    {ev.summary}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#F0EBE1] text-xs">
                    <div>
                      <p className="font-semibold text-[#0F2040] mb-1">
                        Verified Historical Consensus
                      </p>
                      <p className="text-[#424957] leading-relaxed">
                        {ev.verifiedConsensus}
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#78350F] mb-1">
                        Debate &amp; Historiographical Nuance
                      </p>
                      <p className="text-[#424957] leading-relaxed">
                        {ev.historiographicalDebate}
                      </p>
                    </div>
                  </div>

                  <p className="font-mono text-[11px] text-[#5A616E]">
                    Archive Reference: {ev.archiveCitation}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Archive Inventory & Citation Selector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-semibold text-[#0F2040]">
                  Archival Holdings
                </h2>
                <div className="inline-flex bg-[#EFEAE0] p-0.5 rounded text-xs">
                  <button
                    type="button"
                    onClick={() => setCitationStyle("chicago")}
                    className={`px-2.5 py-1 rounded font-medium ${
                      citationStyle === "chicago"
                        ? "bg-[#FFFFFF] text-[#0F2040]"
                        : "text-[#5A616E]"
                    }`}
                  >
                    Chicago
                  </button>
                  <button
                    type="button"
                    onClick={() => setCitationStyle("apa")}
                    className={`px-2.5 py-1 rounded font-medium ${
                      citationStyle === "apa"
                        ? "bg-[#FFFFFF] text-[#0F2040]"
                        : "text-[#5A616E]"
                    }`}
                  >
                    APA
                  </button>
                </div>
              </div>

              {filteredArchives.map((doc) => {
                const isSelected = doc.id === selectedDoc.id;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setPrimaryDocId(doc.id)}
                    className={`w-full text-left p-5 rounded-lg border transition-colors space-y-1.5 ${
                      isSelected
                        ? "bg-[#0F2040] text-[#FFFFFF] border-[#0F2040]"
                        : "bg-[#FFFFFF] text-[#1A1D24] border-[#E4DDD0] hover:border-[#B5892E]"
                    }`}
                  >
                    <p
                      className={`font-mono text-xs ${
                        isSelected ? "text-[#DFB65C]" : "text-[#78350F]"
                      }`}
                    >
                      {doc.accessionNumber} · {doc.sourceType} Source
                    </p>
                    <h3 className="font-serif text-lg font-semibold leading-snug">
                      {doc.title}
                    </h3>
                    <p
                      className={`text-xs ${
                        isSelected ? "text-[#D9E0EC]" : "text-[#5A616E]"
                      }`}
                    >
                      {doc.origin} · {doc.dateCreated}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Document Inspection Card */}
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EBE5D8] pb-4">
                <div>
                  <p className="font-mono text-xs text-[#78350F]">
                    {selectedDoc.accessionNumber} · {selectedDoc.sourceType} Record
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#0F2040] mt-1">
                    {selectedDoc.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onAnalyzeWithAi(
                      `Analyze this historical document (${selectedDoc.accessionNumber}) for provenance, historical context, and corroboration.`,
                      selectedDoc.excerptEnglish
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[#C99A3B] text-[#0F2040] rounded-md hover:bg-[#F9F7F2]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#B5892E]" />
                  AI Source Analysis
                </button>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs border-b border-[#EBE5D8] pb-4">
                <div>
                  <dt className="text-[#5A616E]">Repository</dt>
                  <dd className="font-medium text-[#0F2040] mt-0.5">{selectedDoc.repository}</dd>
                </div>
                <div>
                  <dt className="text-[#5A616E]">Original Language &amp; Date</dt>
                  <dd className="font-medium text-[#0F2040] mt-0.5">
                    {selectedDoc.languageOriginal} · {selectedDoc.dateCreated}
                  </dd>
                </div>
              </dl>

              <div className="space-y-3">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#78350F] mb-1">
                    Original Excerpt
                  </h3>
                  <p className="p-4 bg-[#F9F7F2] border border-[#E4DDD0] rounded-md font-serif italic text-base text-[#1A1D24]">
                    "{selectedDoc.excerptOriginal}"
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#78350F] mb-1">
                    English Research Translation / Abstract
                  </h3>
                  <p className="text-sm text-[#262B35] leading-relaxed">
                    {selectedDoc.excerptEnglish}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
                  <div>
                    <p className="font-semibold text-[#0F2040]">Provenance Notes</p>
                    <p className="text-[#424957] mt-1 leading-relaxed">
                      {selectedDoc.provenanceNotes}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#78350F]">Methodological Limitations &amp; Bias</p>
                    <p className="text-[#424957] mt-1 leading-relaxed">
                      {selectedDoc.limitationsOrBias}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#F9F7F2] border border-[#E4DDD0] rounded-md p-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase text-[#78350F]">
                    Formatted {citationStyle.toUpperCase()} Citation
                  </p>
                  <p className="text-xs text-[#262B35] mt-1 break-words">
                    {citationStyle === "chicago"
                      ? selectedDoc.citationChicago
                      : selectedDoc.citationApa}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyCitation(selectedDoc)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#0F2040] text-[#FFFFFF] rounded hover:bg-[#193261] shrink-0"
                >
                  {copiedId === selectedDoc.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Side-by-Side Source Comparison Matrix */}
          <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EBE5D8] pb-3">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#0F2040]">
                  Side-by-Side Historical Account Comparator
                </h2>
                <p className="text-xs text-[#5A616E]">
                  Contrast primary evidence against secondary historiography or parallel regional records.
                </p>
              </div>
              <select
                aria-label="Select comparison source"
                value={comparedDoc.id}
                onChange={(e) => setCompareDocId(e.target.value)}
                className="px-3 py-2 text-xs font-medium bg-[#F9F7F2] border border-[#D6CEBE] rounded-md text-[#0F2040]"
              >
                {ARCHIVE_DOCUMENTS.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    Compare with: {doc.accessionNumber} ({doc.sourceType})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[selectedDoc, comparedDoc].map((doc, idx) => (
                <div
                  key={`${doc.id}-${idx}`}
                  className="p-5 bg-[#F9F7F2] border border-[#E4DDD0] rounded-md space-y-2.5"
                >
                  <p className="font-mono text-xs text-[#78350F]">
                    Source {idx === 0 ? "A" : "B"} · {doc.sourceType} · {doc.dateCreated}
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-[#0F2040]">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-[#262B35] leading-relaxed">
                    {doc.excerptEnglish}
                  </p>
                  <p className="text-xs text-[#5A616E] pt-2 border-t border-[#E4DDD0]">
                    <strong>Limitation:</strong> {doc.limitationsOrBias}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
