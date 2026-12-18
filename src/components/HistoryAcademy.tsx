import React, { useState } from "react";
import { Award, CheckCircle2, BookOpen, ChevronRight, Sparkles } from "lucide-react";
import type {
  CertificateRecord,
  Course,
  HistoryCategory,
  PathwayLevel,
} from "../types/history";
import { COURSES, LEARNING_PATHWAY_LEVELS } from "../data/platformData";

interface HistoryAcademyProps {
  completedCourseIds: string[];
  certificates: CertificateRecord[];
  holderName: string;
  onCompleteCourse: (course: Course, scorePercent: number) => void;
  onAskAiAboutCourse: (topic: string) => void;
}

const CATEGORIES: ("All" | HistoryCategory)[] = [
  "All",
  "African History",
  "World History",
  "Ancient Civilizations",
  "Political & Economic",
  "Military History",
  "Social & Cultural",
  "Modern & Contemporary",
];

export const HistoryAcademy: React.FC<HistoryAcademyProps> = ({
  completedCourseIds,
  certificates,
  holderName,
  onCompleteCourse,
  onAskAiAboutCourse,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<"All" | HistoryCategory>("All");
  const [selectedLevel, setSelectedLevel] = useState<0 | PathwayLevel>(0);
  const [activeCourseId, setActiveCourseId] = useState<string>(COURSES[0].id);
  const [activeTab, setActiveTab] = useState<"lessons" | "exam">("lessons");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [examResult, setExamResult] = useState<{
    scorePercent: number;
    passed: boolean;
    submitted: boolean;
  } | null>(null);

  const filteredCourses = COURSES.filter((c) => {
    const matchCat = selectedCategory === "All" || c.category === selectedCategory;
    const matchLvl = selectedLevel === 0 || c.level === selectedLevel;
    return matchCat && matchLvl;
  });

  const activeCourse =
    COURSES.find((c) => c.id === activeCourseId) || filteredCourses[0] || COURSES[0];

  const isCourseCompleted = completedCourseIds.includes(activeCourse.id);
  const earnedCertificate = certificates.find((cert) => cert.courseId === activeCourse.id);

  const handleSelectCourse = (courseId: string) => {
    setActiveCourseId(courseId);
    setActiveTab("lessons");
    setAnswers({});
    setExamResult(null);
  };

  const handleSubmitExam = (e: React.FormEvent) => {
    e.preventDefault();
    const total = activeCourse.examQuestions.length;
    let correct = 0;
    activeCourse.examQuestions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        correct += 1;
      }
    });
    const scorePercent = Math.round((correct / total) * 100);
    const passed = scorePercent >= activeCourse.passingScorePercent;
    setExamResult({ scorePercent, passed, submitted: true });
    if (passed) {
      onCompleteCourse(activeCourse, scorePercent);
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 space-y-8">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DED6C6] pb-5">
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-widest text-[#78350F]">
            Global History Academy · Levels 1–5
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2040]">
            African &amp; World History Curriculum
          </h1>
          <p className="text-sm text-[#424957] max-w-2xl">
            Read peer-grounded historical modules, distinguish verified facts from historiographical debates, and pass proctored examinations to earn completion certificates.
          </p>
        </div>

        <div className="text-xs text-[#5A616E] tabular-nums">
          Completed: <strong className="text-[#0F2040]">{completedCourseIds.length}/{COURSES.length} Courses</strong>
          <span className="mx-2" aria-hidden="true">·</span>
          Certificates Earned: <strong className="text-[#0F2040]">{certificates.length}</strong>
        </div>
      </div>

      {/* Interactive Filters */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? "bg-[#0F2040] text-[#FFFFFF]"
                  : "bg-[#FFFFFF] border border-[#E4DDD0] text-[#424957] hover:border-[#B5892E]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedLevel(0)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              selectedLevel === 0
                ? "bg-[#B5892E] text-[#FFFFFF]"
                : "bg-[#EFEAE0] text-[#3C424F] hover:bg-[#E4DDD0]"
            }`}
          >
            All Pathway Levels
          </button>
          {LEARNING_PATHWAY_LEVELS.map((lvl) => (
            <button
              key={lvl.level}
              type="button"
              onClick={() => setSelectedLevel(lvl.level)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selectedLevel === lvl.level
                  ? "bg-[#B5892E] text-[#FFFFFF]"
                  : "bg-[#EFEAE0] text-[#3C424F] hover:bg-[#E4DDD0]"
              }`}
            >
              L{lvl.level}: {lvl.title}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Column Course Catalog & Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Course Index */}
        <aside className="lg:col-span-4 space-y-3">
          {filteredCourses.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 text-sm text-[#5A616E]">
              No courses match this subject and level filter. Select "All" or another pathway level to view available modules.
            </div>
          ) : (
            filteredCourses.map((course) => {
              const selected = course.id === activeCourse.id;
              const completed = completedCourseIds.includes(course.id);
              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => handleSelectCourse(course.id)}
                  className={`w-full text-left p-5 rounded-lg border transition-colors space-y-2 ${
                    selected
                      ? "bg-[#0F2040] text-[#FFFFFF] border-[#0F2040]"
                      : "bg-[#FFFFFF] text-[#1A1D24] border-[#E4DDD0] hover:border-[#B5892E]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className={selected ? "text-[#DFB65C]" : "text-[#78350F]"}>
                      {course.code} · {course.levelTitle}
                    </span>
                    {completed && (
                      <span className="inline-flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-sans font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Passed
                      </span>
                    )}
                  </div>
                  <h2 className="font-serif text-xl font-semibold leading-snug">
                    {course.title}
                  </h2>
                  <p
                    className={`text-xs ${
                      selected ? "text-[#D9E0EC]" : "text-[#5A616E]"
                    }`}
                  >
                    {course.category} · {course.regionFocus} · {course.durationHours}h
                  </p>
                </button>
              );
            })
          )}
        </aside>

        {/* Right Course Reader & Examination Workspace */}
        <section className="lg:col-span-8 bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EBE5D8] pb-5">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs text-[#78350F]">
                {activeCourse.code} · {activeCourse.institution} · Instructor: {activeCourse.instructor}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2040]">
                {activeCourse.title}
              </h2>
              <p className="text-sm text-[#424957] leading-relaxed">
                {activeCourse.overview}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onAskAiAboutCourse(activeCourse.title)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[#C99A3B] text-[#0F2040] rounded-md hover:bg-[#F9F7F2] transition-colors whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B5892E]" />
              Ask AI Historian
            </button>
          </div>

          {/* Reader / Examination Segmented Switch */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="inline-flex bg-[#EFEAE0] p-1 rounded-md">
              <button
                type="button"
                onClick={() => setActiveTab("lessons")}
                className={`px-4 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === "lessons"
                    ? "bg-[#FFFFFF] text-[#0F2040] shadow-sm"
                    : "text-[#475061] hover:text-[#0F2040]"
                }`}
              >
                Course Lessons ({activeCourse.lessons.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("exam")}
                className={`px-4 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === "exam"
                    ? "bg-[#FFFFFF] text-[#0F2040] shadow-sm"
                    : "text-[#475061] hover:text-[#0F2040]"
                }`}
              >
                Module Examination ({activeCourse.examQuestions.length} Questions)
              </button>
            </div>

            {isCourseCompleted && earnedCertificate && (
              <div className="text-xs font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-md tabular-nums">
                Certificate Issued: {earnedCertificate.certificateNumber} ({earnedCertificate.scorePercent}%)
              </div>
            )}
          </div>

          {activeTab === "lessons" ? (
            <div className="space-y-6">
              {/* Learning Objectives */}
              <div className="bg-[#F9F7F2] border border-[#E4DDD0] rounded-lg p-5 space-y-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#78350F]">
                  Learning Objectives
                </h3>
                <ul className="space-y-1.5 text-sm text-[#2A303D]">
                  {activeCourse.learningObjectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-[#B5892E] shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Lessons */}
              {activeCourse.lessons.map((lesson) => (
                <article
                  key={lesson.id}
                  className="border border-[#E4DDD0] rounded-lg p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-xl font-semibold text-[#0F2040]">
                      {lesson.title}
                    </h3>
                    <span className="font-mono text-xs text-[#5A616E] tabular-nums">
                      {lesson.durationMinutes} min study
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#78350F]">
                    {lesson.summary}
                  </p>
                  <p className="text-[15px] text-[#262B35] leading-relaxed max-w-prose">
                    {lesson.readingText}
                  </p>
                  <div className="pt-3 border-t border-[#F0EBE1] space-y-1.5 text-xs">
                    <p className="text-[#424957]">
                      <strong className="text-[#0F2040]">Primary / Scholarly Reference:</strong>{" "}
                      {lesson.primaryCitation}
                    </p>
                    <p className="text-[#78350F]">
                      <strong>Epistemic Note:</strong> {lesson.distinctionNote}
                    </p>
                  </div>
                </article>
              ))}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveTab("exam")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F2040] text-[#FFFFFF] text-sm font-semibold rounded-md hover:bg-[#193261] transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  Proceed to Module Examination
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitExam} className="space-y-6">
              <div className="bg-[#F9F7F2] border border-[#E4DDD0] rounded-lg p-4 text-xs text-[#424957] flex flex-wrap items-center justify-between gap-2">
                <span>
                  Candidate: <strong className="text-[#0F2040]">{holderName}</strong>
                </span>
                <span>
                  Passing threshold: <strong className="tabular-nums text-[#0F2040]">{activeCourse.passingScorePercent}%</strong> (certificates issued strictly upon passing)
                </span>
              </div>

              {activeCourse.examQuestions.map((q, qIdx) => {
                const chosen = answers[q.id];
                return (
                  <fieldset
                    key={q.id}
                    className="border border-[#E4DDD0] rounded-lg p-5 space-y-3"
                  >
                    <legend className="text-sm font-semibold text-[#0F2040] px-1">
                      Question {qIdx + 1}. {q.prompt}
                    </legend>
                    <div className="space-y-2">
                      {q.options.map((option, optIdx) => {
                        const isChecked = chosen === optIdx;
                        const isCorrect = optIdx === q.correctIndex;
                        return (
                          <label
                            key={optIdx}
                            className={`flex items-start gap-3 p-3 rounded-md border cursor-pointer text-sm transition-colors ${
                              isChecked
                                ? "bg-[#F9F7F2] border-[#0F2040]"
                                : "bg-[#FFFFFF] border-[#E4DDD0] hover:border-[#C99A3B]"
                            }`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              checked={isChecked}
                              onChange={() =>
                                setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                              }
                              className="mt-1 accent-[#0F2040]"
                            />
                            <span className="flex-1 text-[#262B35]">{option}</span>
                            {examResult?.submitted && isCorrect && (
                              <span className="text-xs font-semibold text-emerald-700 shrink-0">
                                Correct Answer
                              </span>
                            )}
                          </label>
                        );
                      })}
                    </div>
                    {examResult?.submitted && (
                      <p className="text-xs text-[#424957] pt-2 border-t border-[#F0EBE1]">
                        <strong>Explanation:</strong> {q.explanation}
                      </p>
                    )}
                  </fieldset>
                );
              })}

              {examResult?.submitted && (
                <div
                  className={`p-5 rounded-lg border text-sm ${
                    examResult.passed
                      ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                      : "bg-amber-50 border-amber-200 text-amber-950"
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold">
                    <Award className="w-4 h-4" />
                    <span>
                      Score: <span className="tabular-nums">{examResult.scorePercent}%</span> —{" "}
                      {examResult.passed
                        ? "Examination Passed! Course completion certificate has been recorded in your Portfolio."
                        : "Below passing threshold. Review the lesson citations above and retry."}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setExamResult(null);
                  }}
                  className="px-4 py-2 text-xs font-semibold border border-[#D6CEBE] text-[#424957] rounded-md hover:bg-[#F9F7F2]"
                >
                  Reset Answers
                </button>
                <button
                  type="submit"
                  disabled={Object.keys(answers).length < activeCourse.examQuestions.length}
                  className="px-5 py-2.5 bg-[#0F2040] text-[#FFFFFF] text-sm font-semibold rounded-md hover:bg-[#193261] disabled:opacity-50 transition-colors"
                >
                  Submit &amp; Grade Examination
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
};
