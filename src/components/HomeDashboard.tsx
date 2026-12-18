import React from "react";
import { ArrowRight, BookOpen, Compass, Briefcase, Award, Sparkles } from "lucide-react";
import type {
  AppSection,
  CertificateRecord,
  JobApplication,
  LanguageCode,
  ScholarProfile,
} from "../types/history";
import type { UiDictionary } from "../data/translations";
import {
  COURSES,
  INITIAL_JOBS,
  LEARNING_PATHWAY_LEVELS,
  PRACTICE_SCENARIOS,
} from "../data/platformData";

interface HomeDashboardProps {
  t: UiDictionary;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onNavigate: (section: AppSection) => void;
  profile: ScholarProfile;
  completedCourseIds: string[];
  completedPracticeIds: string[];
  certificates: CertificateRecord[];
  applications: JobApplication[];
  totalJobsCount: number;
}

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "rw", label: "Kinyarwanda" },
  { code: "sw", label: "Kiswahili" },
];

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  t,
  language,
  onLanguageChange,
  onNavigate,
  profile,
  completedCourseIds,
  completedPracticeIds,
  certificates,
  applications,
  totalJobsCount,
}) => {
  const highestCompletedLevel = completedCourseIds.reduce((max, id) => {
    const course = COURSES.find((c) => c.id === id);
    return course && course.level > max ? course.level : max;
  }, 0);

  return (
    <div className="space-y-12 pb-16">
      {/* Operational Institutional Utility Ribbon */}
      <div className="bg-[#EFEAE0] border-b border-[#DED6C6]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#3C424F]">
          <div className="flex flex-wrap items-center gap-2 font-medium">
            <span>{t.founderLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{t.marketLabel}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[#5A616E] hidden sm:inline">{t.languageLabel}:</span>
            <div className="inline-flex items-center bg-[#FFFFFF] border border-[#D6CEBE] rounded-md p-0.5">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    language === lang.code
                      ? "bg-[#0F2040] text-[#FFFFFF]"
                      : "text-[#475061] hover:text-[#0F2040]"
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Marquee Hero (2-column stretched split) */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#78350F]">
                {t.slogan}
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F2040] leading-[1.12] text-balance">
                {t.heroTitle}
              </h1>
              <p className="text-base text-[#424957] leading-relaxed max-w-2xl">
                {t.heroSubtitle}
              </p>
            </div>

            <div className="space-y-5 pt-4 border-t border-[#EBE5D8]">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate("academy")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F2040] text-[#FFFFFF] text-sm font-semibold rounded-md hover:bg-[#193261] transition-colors whitespace-nowrap shrink-0"
                >
                  {t.heroPrimaryCta}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("jobs")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F9F7F2] border border-[#C99A3B] text-[#0F2040] text-sm font-semibold rounded-md hover:bg-[#F2ECE0] transition-colors whitespace-nowrap shrink-0"
                >
                  {t.heroSecondaryCta}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("historian")}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#78350F] hover:text-[#0F2040] transition-colors whitespace-nowrap shrink-0"
                >
                  <Sparkles className="w-4 h-4" />
                  Consult AI Historian
                </button>
              </div>

              <div className="text-xs text-[#5A616E] flex flex-wrap items-center gap-2">
                <span>Active Scholar: {profile.fullName}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.location}</span>
                <span aria-hidden="true">·</span>
                <span>
                  Completed Courses: <strong className="tabular-nums text-[#0F2040]">{completedCourseIds.length}/{COURSES.length}</strong>
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative rounded-lg overflow-hidden border border-[#E4DDD0] min-h-[300px] bg-[#0F2040]">
            <img
              src="/src/assets/images/hero_history_archive_1797571966551.jpg"
              alt="Historians and researchers studying primary archival maps inside a sunlit limestone museum hall"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B172E]/90 via-[#0B172E]/30 to-transparent flex flex-col justify-end p-6 text-[#F9F7F2]">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#DFB65C]">
                Fig. 01 · Global Archival Reading Hall
              </p>
              <p className="font-serif text-xl font-semibold mt-1">
                Primary Sources, Fieldwork &amp; Career Readiness
              </p>
              <p className="text-xs text-[#D9E0EC] mt-1">
                Uniting African and world historiography with museum, archive, and heritage employment.
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Institutional KPI Strip */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-5">
            <p className="text-xs text-[#5A616E] font-medium">Academy Modules</p>
            <p className="font-serif text-3xl font-semibold text-[#0F2040] mt-1 tabular-nums">
              {COURSES.length} Courses
            </p>
            <p className="text-xs text-[#78350F] mt-1 tabular-nums">
              {completedCourseIds.length} completed · {certificates.length} certificates
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-5">
            <p className="text-xs text-[#5A616E] font-medium">Practical Simulations</p>
            <p className="font-serif text-3xl font-semibold text-[#0F2040] mt-1 tabular-nums">
              {PRACTICE_SCENARIOS.length} Field Labs
            </p>
            <p className="text-xs text-[#78350F] mt-1 tabular-nums">
              {completedPracticeIds.length} graded submissions logged
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-5">
            <p className="text-xs text-[#5A616E] font-medium">Professional Pathways</p>
            <p className="font-serif text-3xl font-semibold text-[#0F2040] mt-1 tabular-nums">
              10 Tracks
            </p>
            <p className="text-xs text-[#5A616E] mt-1">
              Education vs. legal licensing mapped
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-5">
            <p className="text-xs text-[#5A616E] font-medium">Verified Opportunities</p>
            <p className="font-serif text-3xl font-semibold text-[#0F2040] mt-1 tabular-nums">
              {totalJobsCount || INITIAL_JOBS.length} Active
            </p>
            <p className="text-xs text-[#78350F] mt-1 tabular-nums">
              {applications.length} applications submitted
            </p>
          </div>
        </div>
      </section>

      {/* 5-Level Professional Learning Pathway */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DED6C6] pb-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#78350F]">
              Structured Progression
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2040]">
              5-Level History Professional Pathway
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("academy")}
            className="text-sm font-semibold text-[#0F2040] hover:text-[#B5892E] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            Enter Academy Curriculum
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {LEARNING_PATHWAY_LEVELS.map((lvl) => {
            const reached = highestCompletedLevel >= lvl.level;
            return (
              <button
                key={lvl.level}
                type="button"
                onClick={() => onNavigate("academy")}
                className={`text-left p-5 rounded-lg border transition-colors flex flex-col justify-between gap-4 ${
                  reached
                    ? "bg-[#0F2040] text-[#FFFFFF] border-[#0F2040]"
                    : "bg-[#FFFFFF] text-[#1A1D24] border-[#E4DDD0] hover:border-[#B5892E]"
                }`}
              >
                <div className="space-y-2">
                  <p
                    className={`font-mono text-xs uppercase tracking-wider tabular-nums ${
                      reached ? "text-[#DFB65C]" : "text-[#78350F]"
                    }`}
                  >
                    Level 0{lvl.level} · {reached ? "Completed" : "Available"}
                  </p>
                  <h3 className="font-serif text-xl font-semibold leading-snug">
                    {lvl.title}
                  </h3>
                  <p
                    className={`text-xs leading-relaxed ${
                      reached ? "text-[#D9E0EC]" : "text-[#5A616E]"
                    }`}
                  >
                    {lvl.subtitle}
                  </p>
                </div>
                <p
                  className={`text-xs pt-3 border-t ${
                    reached
                      ? "border-[#233B69] text-[#E6ECF5]"
                      : "border-[#F0EBE1] text-[#424957]"
                  }`}
                >
                  {lvl.outcome}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Three Curatorial Pillar Spotlights */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-5">
        <div className="border-b border-[#DED6C6] pb-3">
          <p className="font-mono text-xs uppercase tracking-widest text-[#78350F]">
            Core Platform Modules
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F2040]">
            Scholarship, Field Practice &amp; Verified Careers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Academy & Heritage */}
          <article className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg overflow-hidden flex flex-col">
            <div className="aspect-[4/3] bg-[#EAE3D5] overflow-hidden">
              <img
                src="/src/assets/images/academy_african_heritage_1797571967177.jpg"
                alt="East African royal basketry and forged iron artifacts on museum pedestals"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs text-[#5A616E]">
                  Global History Academy · 7 Subjects · Certificates
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#0F2040]">
                  African &amp; World History Library
                </h3>
                <p className="text-sm text-[#424957] leading-relaxed">
                  Study Great Lakes kingdoms, Aksum, Trans-Saharan commerce, and modern statehood with proctored module examinations.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("academy")}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2040] hover:text-[#B5892E] self-start"
              >
                <BookOpen className="w-4 h-4" />
                Open History Academy
              </button>
            </div>
          </article>

          {/* Card 2: Research Lab & Practice */}
          <article className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg overflow-hidden flex flex-col">
            <div className="aspect-[4/3] bg-[#EAE3D5] overflow-hidden">
              <img
                src="/src/assets/images/archive_manuscript_lab_1797571967618.jpg"
                alt="Archivist wearing cotton gloves measuring historic cartography with brass calipers"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs text-[#5A616E]">
                  Research Lab · ISAD(G) Archives · Stratigraphy
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#0F2040]">
                  Timeline, Archives &amp; Field Practice
                </h3>
                <p className="text-sm text-[#424957] leading-relaxed">
                  Compare primary and secondary accounts, format Chicago/APA citations, and complete graded archaeology and curation labs.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate("research")}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2040] hover:text-[#B5892E]"
                >
                  <Compass className="w-4 h-4" />
                  Timeline &amp; Archives
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("practice")}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#78350F] hover:text-[#0F2040]"
                >
                  <Award className="w-4 h-4" />
                  Practice Room
                </button>
              </div>
            </div>
          </article>

          {/* Card 3: Heritage & Jobs */}
          <article className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg overflow-hidden flex flex-col">
            <div className="aspect-[4/3] bg-[#EAE3D5] overflow-hidden">
              <img
                src="/src/assets/images/heritage_cultural_tour_1797571968439.jpg"
                alt="Heritage guide leading visitors through historic stone monuments and bronze inscriptions"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs text-[#5A616E]">
                  10 Career Pathways · Verified Employers · CV Lab
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#0F2040]">
                  Heritage Tourism &amp; Global Jobs
                </h3>
                <p className="text-sm text-[#424957] leading-relaxed">
                  Explore virtual heritage sites, prepare CVs and interview portfolios, and apply to verified museum, archive, and research roles.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("jobs")}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2040] hover:text-[#B5892E] self-start"
              >
                <Briefcase className="w-4 h-4" />
                Explore Careers &amp; Jobs
              </button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};
