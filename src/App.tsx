import { useEffect, useState } from "react";
import type {
  AppSection,
  CertificateRecord,
  Course,
  JobApplication,
  JobListing,
  LanguageCode,
  ScholarProfile,
  TimelineEvent,
} from "./types/history";
import { TRANSLATIONS } from "./data/translations";
import { INITIAL_JOBS } from "./data/platformData";
import { TopNav } from "./components/TopNav";
import { HomeDashboard } from "./components/HomeDashboard";
import { HistoryAcademy } from "./components/HistoryAcademy";
import { TimelineAndResearchLab } from "./components/TimelineAndResearchLab";
import { PracticeAndHeritage } from "./components/PracticeAndHeritage";
import { CareersAndJobs } from "./components/CareersAndJobs";
import { AiHistorian, type HistorianMode } from "./components/AiHistorian";
import { PortfolioAndAdmin } from "./components/PortfolioAndAdmin";

const STORAGE_KEY = "history_job_practice_pro_v1";

const DEFAULT_PROFILE: ScholarProfile = {
  fullName: "Nayituriki Emmanuel",
  location: "Kigali, Rwanda",
  headline: "History Researcher, Heritage Educator & Archival Trainee",
  education: "B.A. History & Heritage Studies (Rwanda)",
  practicalSkills: [
    "ISAD(G) Cataloguing",
    "Oral History Interviewing",
    "Primary Source Criticism",
    "Heritage Interpretation",
  ],
  languages: "Kinyarwanda, English, French",
  cvSummary:
    "Dedicated historian and heritage practitioner connecting East African and global historiography with archival preservation, museum curation, and cultural tourism.",
  activePlanId: "plan-free",
};

interface PersistedState {
  language: LanguageCode;
  profile: ScholarProfile;
  completedCourseIds: string[];
  completedPracticeIds: string[];
  certificates: CertificateRecord[];
  customTimelineEvents: TimelineEvent[];
  jobs: JobListing[];
  applications: JobApplication[];
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        language: parsed.language || "en",
        profile: parsed.profile || DEFAULT_PROFILE,
        completedCourseIds: parsed.completedCourseIds || [],
        completedPracticeIds: parsed.completedPracticeIds || [],
        certificates: parsed.certificates || [],
        customTimelineEvents: parsed.customTimelineEvents || [],
        jobs: parsed.jobs && parsed.jobs.length > 0 ? parsed.jobs : INITIAL_JOBS,
        applications: parsed.applications || [],
      };
    }
  } catch {
    // Fallback cleanly to defaults
  }
  return {
    language: "en",
    profile: DEFAULT_PROFILE,
    completedCourseIds: [],
    completedPracticeIds: [],
    certificates: [],
    customTimelineEvents: [],
    jobs: INITIAL_JOBS,
    applications: [],
  };
}

export default function App() {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [activeSection, setActiveSection] = useState<AppSection>("home");
  const [aiLaunch, setAiLaunch] = useState<{
    prompt?: string;
    context?: string;
    mode?: HistorianMode;
  }>({});

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const t = TRANSLATIONS[state.language] || TRANSLATIONS.en;

  const handleCompleteCourse = (course: Course, scorePercent: number) => {
    setState((prev) => {
      const alreadyHasCert = prev.certificates.some(
        (c) => c.courseId === course.id
      );
      const nextCompleted = prev.completedCourseIds.includes(course.id)
        ? prev.completedCourseIds
        : [...prev.completedCourseIds, course.id];

      const nextCertificates = alreadyHasCert
        ? prev.certificates.map((c) =>
            c.courseId === course.id && scorePercent > c.scorePercent
              ? { ...c, scorePercent }
              : c
          )
        : [
            ...prev.certificates,
            {
              id: `cert-${Date.now()}`,
              certificateNumber: `HJPP-${course.code}-${String(
                prev.certificates.length + 101
              )}`,
              courseId: course.id,
              courseTitle: course.title,
              levelTitle: course.levelTitle,
              scorePercent,
              issuedAt: new Date().toISOString().slice(0, 10),
              holderName: prev.profile.fullName,
              disclaimer:
                "Issued for verified completion of coursework and examination on History Job & Practice Pro; not a statutory degree or state license.",
            },
          ];

      return {
        ...prev,
        completedCourseIds: nextCompleted,
        certificates: nextCertificates,
      };
    });
  };

  const handleCompletePractice = (scenarioId: string) => {
    setState((prev) => ({
      ...prev,
      completedPracticeIds: prev.completedPracticeIds.includes(scenarioId)
        ? prev.completedPracticeIds
        : [...prev.completedPracticeIds, scenarioId],
    }));
  };

  const handleApplyToJob = (job: JobListing, coverNote: string) => {
    setState((prev) => ({
      ...prev,
      applications: [
        {
          id: `app-${Date.now()}`,
          jobId: job.id,
          jobTitle: job.title,
          employer: job.employer,
          applicantName: prev.profile.fullName,
          appliedAt: new Date().toISOString().slice(0, 10),
          status: "Submitted",
          coverNote,
        },
        ...prev.applications,
      ],
    }));
  };

  const openAiWithPrompt = (
    prompt: string,
    context?: string,
    mode: HistorianMode = "explain"
  ) => {
    setAiLaunch({ prompt, context, mode });
    setActiveSection("historian");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F2] text-[#1A1D24]">
      <TopNav
        activeSection={activeSection}
        onNavigate={setActiveSection}
        t={t}
      />

      <main className="flex-1">
        {activeSection === "home" && (
          <HomeDashboard
            t={t}
            language={state.language}
            onLanguageChange={(language) =>
              setState((prev) => ({ ...prev, language }))
            }
            onNavigate={setActiveSection}
            profile={state.profile}
            completedCourseIds={state.completedCourseIds}
            completedPracticeIds={state.completedPracticeIds}
            certificates={state.certificates}
            applications={state.applications}
            totalJobsCount={state.jobs.length}
          />
        )}

        {activeSection === "academy" && (
          <HistoryAcademy
            completedCourseIds={state.completedCourseIds}
            certificates={state.certificates}
            holderName={state.profile.fullName}
            onCompleteCourse={handleCompleteCourse}
            onAskAiAboutCourse={(topic) =>
              openAiWithPrompt(
                `Explain the core historiography, primary sources, and open debates around: ${topic}`,
                undefined,
                "explain"
              )
            }
          />
        )}

        {activeSection === "research" && (
          <TimelineAndResearchLab
            customTimelineEvents={state.customTimelineEvents}
            onAddTimelineEvent={(ev) =>
              setState((prev) => ({
                ...prev,
                customTimelineEvents: [...prev.customTimelineEvents, ev],
              }))
            }
            onAnalyzeWithAi={(prompt, context) =>
              openAiWithPrompt(prompt, context, "document")
            }
          />
        )}

        {activeSection === "practice" && (
          <PracticeAndHeritage
            completedPracticeIds={state.completedPracticeIds}
            onCompletePractice={handleCompletePractice}
          />
        )}

        {activeSection === "jobs" && (
          <CareersAndJobs
            jobs={state.jobs}
            applications={state.applications}
            profile={state.profile}
            onUpdateProfile={(profile) =>
              setState((prev) => ({ ...prev, profile }))
            }
            onApplyToJob={handleApplyToJob}
            onPostJob={(job) =>
              setState((prev) => ({ ...prev, jobs: [job, ...prev.jobs] }))
            }
            onUpdateApplicationStatus={(applicationId, status) =>
              setState((prev) => ({
                ...prev,
                applications: prev.applications.map((a) =>
                  a.id === applicationId ? { ...a, status } : a
                ),
              }))
            }
            onLaunchInterviewAi={(roleTitle) =>
              openAiWithPrompt(
                `Prepare 4 realistic technical and scenario-based interview questions with strong answer guidance for a candidate applying to the role: ${roleTitle}.`,
                undefined,
                "interview"
              )
            }
          />
        )}

        {activeSection === "historian" && (
          <AiHistorian
            t={t}
            language={state.language}
            initialPrompt={aiLaunch.prompt}
            initialContext={aiLaunch.context}
            initialMode={aiLaunch.mode}
          />
        )}

        {activeSection === "portfolio" && (
          <PortfolioAndAdmin
            profile={state.profile}
            onUpdateProfile={(profile) =>
              setState((prev) => ({ ...prev, profile }))
            }
            certificates={state.certificates}
            completedCourseIds={state.completedCourseIds}
            completedPracticeIds={state.completedPracticeIds}
            applications={state.applications}
            jobs={state.jobs}
            customTimelineEvents={state.customTimelineEvents}
            onRemoveCustomTimelineEvent={(id) =>
              setState((prev) => ({
                ...prev,
                customTimelineEvents: prev.customTimelineEvents.filter(
                  (e) => e.id !== id
                ),
              }))
            }
            onToggleVerifyJob={(jobId) =>
              setState((prev) => ({
                ...prev,
                jobs: prev.jobs.map((j) =>
                  j.id === jobId
                    ? { ...j, employerVerified: !j.employerVerified }
                    : j
                ),
              }))
            }
          />
        )}
      </main>

      <footer className="bg-[#0F2040] text-[#D9E0EC] border-t border-[#1E355E] mt-12">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div>
            <p className="font-serif text-base font-semibold text-[#F9F7F2]">
              History Job &amp; Practice Pro
            </p>
            <p className="text-[#AEB9CE] mt-0.5">
              Understand the Past. Master the Present. Build the Future. · Founder: Nayituriki Emmanuel
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveSection("academy")}
              className="hover:text-[#DFB65C]"
            >
              Academy
            </button>
            <button
              type="button"
              onClick={() => setActiveSection("research")}
              className="hover:text-[#DFB65C]"
            >
              Archives
            </button>
            <button
              type="button"
              onClick={() => setActiveSection("practice")}
              className="hover:text-[#DFB65C]"
            >
              Heritage &amp; Practice
            </button>
            <button
              type="button"
              onClick={() => setActiveSection("jobs")}
              className="hover:text-[#DFB65C]"
            >
              Careers &amp; Jobs
            </button>
            <button
              type="button"
              onClick={() => setActiveSection("portfolio")}
              className="hover:text-[#DFB65C]"
            >
              Plans &amp; Certificates
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
