import React, { useState } from "react";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type {
  JobApplication,
  JobListing,
  OpportunityType,
  ScholarProfile,
} from "../types/history";
import { CAREER_PATHWAYS } from "../data/platformData";

interface CareersAndJobsProps {
  jobs: JobListing[];
  applications: JobApplication[];
  profile: ScholarProfile;
  onUpdateProfile: (next: ScholarProfile) => void;
  onApplyToJob: (job: JobListing, coverNote: string) => void;
  onPostJob: (job: JobListing) => void;
  onUpdateApplicationStatus: (
    applicationId: string,
    status: JobApplication["status"]
  ) => void;
  onLaunchInterviewAi: (roleTitle: string) => void;
}

export const CareersAndJobs: React.FC<CareersAndJobsProps> = ({
  jobs,
  applications,
  profile,
  onUpdateProfile,
  onApplyToJob,
  onPostJob,
  onUpdateApplicationStatus,
  onLaunchInterviewAi,
}) => {
  const [activeTab, setActiveTab] = useState<
    "marketplace" | "pathways" | "cv" | "employer"
  >("marketplace");
  const [typeFilter, setTypeFilter] = useState<"All" | OpportunityType>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [applyingJob, setApplyingJob] = useState<JobListing | null>(null);
  const [coverNote, setCoverNote] = useState("");
  const [cvSavedMessage, setCvSavedMessage] = useState(false);

  // Employer posting form state
  const [postTitle, setPostTitle] = useState("");
  const [postEmployer, setPostEmployer] = useState("");
  const [postLocation, setPostLocation] = useState("Kigali");
  const [postCountry, setPostCountry] = useState("Rwanda");
  const [postType, setPostType] = useState<OpportunityType>("Paid Role");
  const [postComp, setPostComp] = useState("");
  const [postTrack, setPostTrack] = useState("Archivist");
  const [postSummary, setPostSummary] = useState("");

  const filteredJobs = jobs.filter((job) => {
    const matchType = typeFilter === "All" || job.opportunityType === typeFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchQuery =
      !q ||
      job.title.toLowerCase().includes(q) ||
      job.employer.toLowerCase().includes(q) ||
      job.location.toLowerCase().includes(q) ||
      job.careerTrack.toLowerCase().includes(q);
    return matchType && matchQuery;
  });

  const appliedJobIds = new Set(applications.map((a) => a.jobId));

  const handleConfirmApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingJob) return;
    onApplyToJob(
      applyingJob,
      coverNote.trim() ||
        `Applying with verified CV profile (${profile.fullName} · ${profile.headline}).`
    );
    setApplyingJob(null);
    setCoverNote("");
  };

  const handleEmployerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim() || !postEmployer.trim()) return;
    onPostJob({
      id: `job-usr-${Date.now()}`,
      title: postTitle.trim(),
      employer: postEmployer.trim(),
      employerVerified: true,
      location: postLocation.trim() || "Kigali",
      country: postCountry.trim() || "Rwanda",
      workMode: "On-site",
      opportunityType: postType,
      compensation: postComp.trim() || "Competitive stipend / salary",
      deadline: "2027-03-31",
      careerTrack: postTrack,
      summary:
        postSummary.trim() ||
        "Verified history, archive, or cultural heritage placement posted via Employer Portal.",
      requirements: [
        "Relevant historical training or verified practical portfolio",
        "Strong source citation and communication rigor",
      ],
      isUserPosted: true,
    });
    setPostTitle("");
    setPostEmployer("");
    setPostComp("");
    setPostSummary("");
    setActiveTab("marketplace");
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DED6C6] pb-5">
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-widest text-[#78350F]">
            History Career Center &amp; Global Job Marketplace
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2040]">
            Pathways, Verified Vacancies &amp; CV Readiness
          </h1>
          <p className="text-sm text-[#424957] max-w-2xl">
            Discover 10 structured history professions, apply to verified paid roles, internships, fellowships, and volunteer programs, and manage employer recruitment.
          </p>
        </div>

        <div className="inline-flex flex-wrap bg-[#EFEAE0] p-1 rounded-md gap-1">
          {[
            { id: "marketplace" as const, label: "Job Marketplace", icon: Briefcase },
            { id: "pathways" as const, label: "10 Career Pathways", icon: ShieldCheck },
            { id: "cv" as const, label: "CV Builder", icon: FileText },
            { id: "employer" as const, label: "Employer Portal", icon: Building2 },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                  activeTab === tab.id
                    ? "bg-[#0F2040] text-[#FFFFFF]"
                    : "text-[#475061] hover:text-[#0F2040]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === "marketplace" && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-4 flex flex-wrap items-center justify-between gap-4">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search role title, museum, location, or track..."
              className="flex-1 min-w-[220px] px-3.5 py-2 text-sm bg-[#F9F7F2] border border-[#D6CEBE] rounded-md focus:outline-none focus:border-[#0F2040]"
            />

            <div className="flex flex-wrap items-center gap-1.5">
              {(["All", "Paid Role", "Internship", "Fellowship", "Volunteer"] as const).map(
                (opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setTypeFilter(opt)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      typeFilter === opt
                        ? "bg-[#0F2040] text-[#FFFFFF]"
                        : "bg-[#EFEAE0] text-[#3C424F] hover:bg-[#E4DDD0]"
                    }`}
                  >
                    {opt}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Listings */}
            <div className="lg:col-span-8 space-y-4">
              {filteredJobs.map((job) => {
                const alreadyApplied = appliedJobIds.has(job.id);
                return (
                  <article
                    key={job.id}
                    className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-1">
                        <p className="font-mono text-xs text-[#78350F]">
                          {job.opportunityType} · {job.careerTrack} ·{" "}
                          {job.employerVerified ? "Verified Employer" : "Pending Verification"}
                        </p>
                        <h2 className="font-serif text-2xl font-semibold text-[#0F2040]">
                          {job.title}
                        </h2>
                        <p className="text-xs text-[#5A616E]">
                          {job.employer} · {job.location}, {job.country} ({job.workMode})
                        </p>
                      </div>

                      <div className="text-right space-y-1">
                        <p className="font-mono text-sm font-semibold text-[#0F2040] tabular-nums">
                          {job.compensation}
                        </p>
                        <p className="font-mono text-[11px] text-[#5A616E] tabular-nums">
                          Deadline: {job.deadline}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-[#262B35] leading-relaxed">
                      {job.summary}
                    </p>

                    <div className="text-xs text-[#424957] space-y-1">
                      <p className="font-semibold text-[#0F2040]">Key Requirements:</p>
                      <ul className="space-y-0.5">
                        {job.requirements.map((req, idx) => (
                          <li key={idx}>• {req}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-[#F0EBE1] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onLaunchInterviewAi(job.title)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#78350F] hover:text-[#0F2040]"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Practice Interview Questions
                      </button>

                      {alreadyApplied ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" />
                          Application Submitted
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setApplyingJob(job)}
                          className="px-4 py-2 bg-[#0F2040] text-[#FFFFFF] text-xs font-semibold rounded-md hover:bg-[#193261] transition-colors"
                        >
                          Apply with Scholar CV
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Application Tracker Sidebar */}
            <aside className="lg:col-span-4 space-y-4">
              {applyingJob && (
                <form
                  onSubmit={handleConfirmApply}
                  className="bg-[#FFFFFF] border border-[#B5892E] rounded-lg p-5 space-y-3"
                >
                  <p className="font-mono text-xs text-[#78350F]">
                    Submit Application
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#0F2040]">
                    {applyingJob.title}
                  </h3>
                  <p className="text-xs text-[#5A616E]">
                    Applicant: {profile.fullName} · {profile.headline}
                  </p>
                  <textarea
                    rows={4}
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    placeholder="Add a brief cover note highlighting your relevant archival, museum, or research training..."
                    className="w-full p-3 text-xs bg-[#F9F7F2] border border-[#D6CEBE] rounded-md"
                  />
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setApplyingJob(null)}
                      className="px-3 py-1.5 text-xs text-[#5A616E] hover:text-[#0F2040]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 text-xs font-semibold bg-[#0F2040] text-[#FFFFFF] rounded-md"
                    >
                      Confirm &amp; Send
                    </button>
                  </div>
                </form>
              )}

              <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-5 space-y-3">
                <h3 className="font-serif text-xl font-semibold text-[#0F2040]">
                  Application Tracker ({applications.length})
                </h3>
                {applications.length === 0 ? (
                  <p className="text-xs text-[#5A616E]">
                    No applications submitted yet. Select any verified vacancy, internship, fellowship, or volunteer program to apply.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {applications.map((app) => (
                      <div
                        key={app.id}
                        className="p-3 bg-[#F9F7F2] border border-[#E4DDD0] rounded-md space-y-1 text-xs"
                      >
                        <p className="font-semibold text-[#0F2040]">{app.jobTitle}</p>
                        <p className="text-[#5A616E]">{app.employer}</p>
                        <p className="font-mono text-[11px] text-[#78350F]">
                          Status: {app.status} · {app.appliedAt}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      )}

      {activeTab === "pathways" && (
        <div className="space-y-5">
          <div className="bg-[#F4EFE4] border border-[#DDD4C2] rounded-lg p-4 text-xs text-[#262B35]">
            <strong className="text-[#0F2040]">Qualification Transparency Standard:</strong>{" "}
            Every pathway below explicitly distinguishes applied educational training offered on this platform from legally regulated university degrees, civil-service credentials, or national tourism/teaching licenses.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CAREER_PATHWAYS.map((pathway, idx) => (
              <article
                key={pathway.id}
                className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-3 border-b border-[#F0EBE1] pb-3">
                  <div>
                    <p className="font-mono text-xs text-[#78350F] tabular-nums">
                      0{idx + 1}. {pathway.domain}
                    </p>
                    <h2 className="font-serif text-2xl font-semibold text-[#0F2040]">
                      {pathway.roleTitle}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLaunchInterviewAi(pathway.roleTitle)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2040] hover:text-[#B5892E] shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#B5892E]" />
                    Interview Prep
                  </button>
                </div>

                <dl className="space-y-2.5 text-xs">
                  <div>
                    <dt className="font-semibold text-[#0F2040]">Practical Training Focus</dt>
                    <dd className="text-[#424957] mt-0.5">{pathway.practicalTrainingFocus}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#0F2040]">Educational Preparation (Platform)</dt>
                    <dd className="text-[#424957] mt-0.5">{pathway.educationalPreparation}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#78350F]">
                      Legal &amp; Institutional Accreditation Distinction
                    </dt>
                    <dd className="text-[#424957] mt-0.5">
                      {pathway.legalOrAccreditationRequirements}
                    </dd>
                  </div>
                  <div className="pt-2 border-t border-[#F0EBE1] flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[#5A616E]">
                      Employers: {pathway.keyEmployers.join(", ")}
                    </span>
                    <span className="font-mono text-[#0F2040] tabular-nums">
                      {pathway.entrySalaryRange}
                    </span>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      )}

      {activeTab === "cv" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCvSavedMessage(true);
              setTimeout(() => setCvSavedMessage(false), 2500);
            }}
            className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-serif text-2xl font-semibold text-[#0F2040]">
              Historian &amp; Heritage Professional CV Builder
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#424957] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profile.fullName}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, fullName: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#424957] mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={profile.location}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, location: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#424957] mb-1">
                  Professional Headline
                </label>
                <input
                  type="text"
                  value={profile.headline}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, headline: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#424957] mb-1">
                  Formal Education
                </label>
                <input
                  type="text"
                  value={profile.education}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, education: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#424957] mb-1">
                  Working Languages
                </label>
                <input
                  type="text"
                  value={profile.languages}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, languages: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#424957] mb-1">
                  Executive Research &amp; Fieldwork Summary
                </label>
                <textarea
                  rows={4}
                  value={profile.cvSummary}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, cvSummary: e.target.value })
                  }
                  className="w-full p-3 text-sm border border-[#D6CEBE] rounded-md"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              {cvSavedMessage ? (
                <span className="text-xs font-semibold text-emerald-700">
                  CV details saved to your Scholar Portfolio.
                </span>
              ) : (
                <span className="text-xs text-[#5A616E]">
                  Changes apply automatically when applying to vacancies.
                </span>
              )}
              <button
                type="submit"
                className="px-5 py-2 bg-[#0F2040] text-[#FFFFFF] text-xs font-semibold rounded-md hover:bg-[#193261]"
              >
                Save CV Profile
              </button>
            </div>
          </form>

          {/* Live CV Preview Card */}
          <aside className="lg:col-span-5 bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 sm:p-8 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#78350F]">
              Live Employer-Ready CV Preview
            </p>
            <div className="border-b border-[#EBE5D8] pb-3">
              <h3 className="font-serif text-2xl font-semibold text-[#0F2040]">
                {profile.fullName}
              </h3>
              <p className="text-sm text-[#78350F] font-medium">{profile.headline}</p>
              <p className="text-xs text-[#5A616E] mt-1">
                {profile.location} · {profile.languages}
              </p>
            </div>
            <div className="space-y-3 text-xs text-[#262B35]">
              <div>
                <p className="font-semibold text-[#0F2040]">Summary</p>
                <p className="mt-1 leading-relaxed">{profile.cvSummary}</p>
              </div>
              <div>
                <p className="font-semibold text-[#0F2040]">Education</p>
                <p className="mt-1">{profile.education}</p>
              </div>
              <div>
                <p className="font-semibold text-[#0F2040]">Core Competencies</p>
                <p className="mt-1">{profile.practicalSkills.join(" · ")}</p>
              </div>
            </div>
          </aside>
        </div>
      )}

      {activeTab === "employer" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleEmployerSubmit}
            className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 sm:p-8 space-y-5"
          >
            <div className="space-y-1 border-b border-[#EBE5D8] pb-4">
              <p className="font-mono text-xs text-[#78350F]">
                Verified Institutional Recruitment
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#0F2040]">
                Publish a History Vacancy, Internship or Fellowship
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#424957] mb-1">
                  Role Title
                </label>
                <input
                  type="text"
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  placeholder="e.g. Assistant Museum Conservator"
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#424957] mb-1">
                  Institution / Employer
                </label>
                <input
                  type="text"
                  value={postEmployer}
                  onChange={(e) => setPostEmployer(e.target.value)}
                  placeholder="e.g. National Museum Archive"
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#424957] mb-1">
                  Opportunity Type
                </label>
                <select
                  value={postType}
                  onChange={(e) => setPostType(e.target.value as OpportunityType)}
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md bg-[#FFFFFF]"
                >
                  <option value="Paid Role">Paid Role</option>
                  <option value="Internship">Internship</option>
                  <option value="Fellowship">Fellowship</option>
                  <option value="Volunteer">Volunteer</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#424957] mb-1">
                  City &amp; Country
                </label>
                <input
                  type="text"
                  value={`${postLocation}`}
                  onChange={(e) => setPostLocation(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#424957] mb-1">
                  Compensation / Stipend
                </label>
                <input
                  type="text"
                  value={postComp}
                  onChange={(e) => setPostComp(e.target.value)}
                  placeholder="e.g. 700,000 RWF / month"
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#424957] mb-1">
                  Career Track
                </label>
                <select
                  value={postTrack}
                  onChange={(e) => setPostTrack(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md bg-[#FFFFFF]"
                >
                  {CAREER_PATHWAYS.map((c) => (
                    <option key={c.id} value={c.roleTitle}>
                      {c.roleTitle}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#424957] mb-1">
                  Country
                </label>
                <input
                  type="text"
                  value={postCountry}
                  onChange={(e) => setPostCountry(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#D6CEBE] rounded-md"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#424957] mb-1">
                  Role Scope &amp; Archival/Heritage Duties
                </label>
                <textarea
                  rows={3}
                  value={postSummary}
                  onChange={(e) => setPostSummary(e.target.value)}
                  placeholder="Describe historical research, cataloguing, or museum duties..."
                  className="w-full p-3 text-sm border border-[#D6CEBE] rounded-md"
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 bg-[#0F2040] text-[#FFFFFF] text-sm font-semibold rounded-md hover:bg-[#193261]"
            >
              Publish Verified Listing
            </button>
          </form>

          {/* Candidate Shortlisting Panel */}
          <aside className="lg:col-span-5 bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 space-y-4">
            <h3 className="font-serif text-xl font-semibold text-[#0F2040]">
              Candidate Shortlisting Queue ({applications.length})
            </h3>
            {applications.length === 0 ? (
              <p className="text-xs text-[#5A616E]">
                Submitted candidate applications appear here for museum and employer shortlisting.
              </p>
            ) : (
              <div className="space-y-3">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="p-4 bg-[#F9F7F2] border border-[#E4DDD0] rounded-md space-y-2 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-[#0F2040]">{app.applicantName}</p>
                        <p className="text-[#5A616E]">{app.jobTitle}</p>
                      </div>
                      <span className="font-mono text-[11px] text-[#78350F]">
                        {app.status}
                      </span>
                    </div>
                    <p className="text-[#424957] italic">"{app.coverNote}"</p>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateApplicationStatus(app.id, "Shortlisted")
                        }
                        className="px-2.5 py-1 bg-[#0F2040] text-[#FFFFFF] rounded text-[11px] font-semibold"
                      >
                        Shortlist
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateApplicationStatus(app.id, "Interview Stage")
                        }
                        className="px-2.5 py-1 bg-[#B5892E] text-[#FFFFFF] rounded text-[11px] font-semibold"
                      >
                        Invite to Interview
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};
