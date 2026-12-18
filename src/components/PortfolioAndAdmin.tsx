import React, { useState } from "react";
import { Award, Check, CreditCard, Shield, Trash2 } from "lucide-react";
import type {
  CertificateRecord,
  JobApplication,
  JobListing,
  ScholarProfile,
  TimelineEvent,
} from "../types/history";
import { COURSES, SUBSCRIPTION_PLANS } from "../data/platformData";

interface PortfolioAndAdminProps {
  profile: ScholarProfile;
  onUpdateProfile: (next: ScholarProfile) => void;
  certificates: CertificateRecord[];
  completedCourseIds: string[];
  completedPracticeIds: string[];
  applications: JobApplication[];
  jobs: JobListing[];
  customTimelineEvents: TimelineEvent[];
  onRemoveCustomTimelineEvent: (id: string) => void;
  onToggleVerifyJob: (jobId: string) => void;
}

export const PortfolioAndAdmin: React.FC<PortfolioAndAdminProps> = ({
  profile,
  onUpdateProfile,
  certificates,
  completedCourseIds,
  completedPracticeIds,
  applications,
  jobs,
  customTimelineEvents,
  onRemoveCustomTimelineEvent,
  onToggleVerifyJob,
}) => {
  const [activeTab, setActiveTab] = useState<
    "certificates" | "plans" | "admin"
  >("certificates");

  const activePlan =
    SUBSCRIPTION_PLANS.find((p) => p.id === profile.activePlanId) ||
    SUBSCRIPTION_PLANS[0];

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DED6C6] pb-5">
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-widest text-[#78350F]">
            Scholar Portfolio · {activePlan.name} ({activePlan.priceRwf})
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F2040]">
            {profile.fullName}
          </h1>
          <p className="text-sm text-[#424957]">
            {profile.headline} · {profile.location}
          </p>
        </div>

        <div className="inline-flex bg-[#EFEAE0] p-1 rounded-md gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("certificates")}
            className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === "certificates"
                ? "bg-[#0F2040] text-[#FFFFFF]"
                : "text-[#475061] hover:text-[#0F2040]"
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            Certificates &amp; Progress
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("plans")}
            className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === "plans"
                ? "bg-[#0F2040] text-[#FFFFFF]"
                : "text-[#475061] hover:text-[#0F2040]"
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            Subscriptions (RWF)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("admin")}
            className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === "admin"
                ? "bg-[#0F2040] text-[#FFFFFF]"
                : "text-[#475061] hover:text-[#0F2040]"
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            Administration &amp; Analytics
          </button>
        </div>
      </div>

      {activeTab === "certificates" && (
        <div className="space-y-6">
          {/* Progress Summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-5">
              <p className="text-xs text-[#5A616E]">Courses Completed</p>
              <p className="font-serif text-3xl font-semibold text-[#0F2040] mt-1 tabular-nums">
                {completedCourseIds.length} / {COURSES.length}
              </p>
            </div>
            <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-5">
              <p className="text-xs text-[#5A616E]">Certificates Issued</p>
              <p className="font-serif text-3xl font-semibold text-[#0F2040] mt-1 tabular-nums">
                {certificates.length}
              </p>
            </div>
            <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-5">
              <p className="text-xs text-[#5A616E]">Field Labs Graded</p>
              <p className="font-serif text-3xl font-semibold text-[#0F2040] mt-1 tabular-nums">
                {completedPracticeIds.length} / 4
              </p>
            </div>
            <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-5">
              <p className="text-xs text-[#5A616E]">Job Applications</p>
              <p className="font-serif text-3xl font-semibold text-[#0F2040] mt-1 tabular-nums">
                {applications.length}
              </p>
            </div>
          </div>

          <div className="bg-[#F4EFE4] border border-[#DDD4C2] rounded-lg p-4 text-xs text-[#262B35]">
            <strong className="text-[#0F2040]">Credential Policy:</strong>{" "}
            Certificates are issued strictly upon passing a course examination in the History Academy. They verify practical educational completion on History Job &amp; Practice Pro and do not replace statutory university degrees or national professional licensing.
          </div>

          {certificates.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-8 text-center space-y-2">
              <p className="font-serif text-2xl font-semibold text-[#0F2040]">
                No Course Certificates Issued Yet
              </p>
              <p className="text-sm text-[#5A616E] max-w-md mx-auto">
                Complete any course lesson and pass its Module Examination in the History Academy to generate your verified completion certificate.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificates.map((cert) => (
                <article
                  key={cert.id}
                  className="bg-[#FFFFFF] border-2 border-[#C99A3B] rounded-lg p-7 space-y-4"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[#78350F]">
                    <span>HISTORY JOB &amp; PRACTICE PRO</span>
                    <span className="tabular-nums">{cert.certificateNumber}</span>
                  </div>

                  <div className="space-y-1 border-y border-[#EBE5D8] py-4">
                    <p className="text-xs uppercase tracking-widest text-[#5A616E]">
                      Certificate of Course Completion
                    </p>
                    <h2 className="font-serif text-2xl font-semibold text-[#0F2040]">
                      {cert.holderName}
                    </h2>
                    <p className="text-sm text-[#262B35]">
                      Successfully completed <strong>{cert.courseTitle}</strong> ({cert.levelTitle}) with an examination score of{" "}
                      <strong className="tabular-nums">{cert.scorePercent}%</strong>.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5A616E]">
                    <span>Issued: {cert.issuedAt}</span>
                    <span>Founder: Nayituriki Emmanuel</span>
                  </div>
                  <p className="text-[11px] text-[#78350F]">{cert.disclaimer}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "plans" && (
        <div className="space-y-6">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-semibold text-[#0F2040]">
              Rwanda Launch &amp; Global Subscription Packages
            </h2>
            <p className="text-sm text-[#424957]">
              Accessible monthly tiers in Rwandan Francs (RWF) alongside institutional licensing for universities, museums, and heritage agencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {SUBSCRIPTION_PLANS.map((plan) => {
              const isCurrent = plan.id === profile.activePlanId;
              return (
                <article
                  key={plan.id}
                  className={`rounded-lg border p-5 flex flex-col justify-between gap-5 ${
                    isCurrent
                      ? "bg-[#0F2040] text-[#FFFFFF] border-[#0F2040]"
                      : "bg-[#FFFFFF] text-[#1A1D24] border-[#E4DDD0]"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <p
                        className={`font-mono text-xs ${
                          isCurrent ? "text-[#DFB65C]" : "text-[#78350F]"
                        }`}
                      >
                        {plan.billingNote}
                      </p>
                      <h3 className="font-serif text-xl font-semibold">
                        {plan.name}
                      </h3>
                    </div>

                    <div>
                      <p className="font-serif text-2xl font-semibold tabular-nums">
                        {plan.priceRwf}
                      </p>
                      <p
                        className={`text-xs ${
                          isCurrent ? "text-[#D9E0EC]" : "text-[#5A616E]"
                        }`}
                      >
                        {plan.priceUsdEquiv}
                      </p>
                    </div>

                    <p
                      className={`text-xs ${
                        isCurrent ? "text-[#E6ECF5]" : "text-[#424957]"
                      }`}
                    >
                      {plan.audience}
                    </p>

                    <ul
                      className={`space-y-1.5 text-xs pt-3 border-t ${
                        isCurrent
                          ? "border-[#233B69] text-[#E6ECF5]"
                          : "border-[#F0EBE1] text-[#262B35]"
                      }`}
                    >
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-[#C99A3B] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onUpdateProfile({ ...profile, activePlanId: plan.id })
                    }
                    className={`w-full py-2 text-xs font-semibold rounded-md transition-colors ${
                      isCurrent
                        ? "bg-[#DFB65C] text-[#0F2040]"
                        : "bg-[#F9F7F2] border border-[#D6CEBE] text-[#0F2040] hover:border-[#B5892E]"
                    }`}
                  >
                    {isCurrent ? "Active Plan" : "Select Package"}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === "admin" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Employer Verification Control */}
          <section className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 space-y-4">
            <div className="border-b border-[#EBE5D8] pb-3">
              <h2 className="font-serif text-2xl font-semibold text-[#0F2040]">
                Employer &amp; Listing Verification Governance
              </h2>
              <p className="text-xs text-[#5A616E]">
                Audit active job marketplace employers to ensure authentic, non-fraudulent vacancies.
              </p>
            </div>

            <div className="space-y-3">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="p-4 bg-[#F9F7F2] border border-[#E4DDD0] rounded-md flex items-center justify-between gap-4 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[#0F2040]">{job.title}</p>
                    <p className="text-[#5A616E]">
                      {job.employer} · {job.opportunityType}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleVerifyJob(job.id)}
                    className={`px-3 py-1.5 rounded font-semibold shrink-0 ${
                      job.employerVerified
                        ? "bg-emerald-700 text-[#FFFFFF]"
                        : "bg-[#EFEAE0] text-[#424957]"
                    }`}
                  >
                    {job.employerVerified ? "Verified" : "Unverified"}
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Community Timeline Moderation */}
          <section className="lg:col-span-5 bg-[#FFFFFF] border border-[#E4DDD0] rounded-lg p-6 space-y-4">
            <div className="border-b border-[#EBE5D8] pb-3">
              <h2 className="font-serif text-2xl font-semibold text-[#0F2040]">
                Scholar Contribution Moderation
              </h2>
              <p className="text-xs text-[#5A616E]">
                Review or remove user-submitted chronological timeline nodes.
              </p>
            </div>

            {customTimelineEvents.length === 0 ? (
              <p className="text-xs text-[#5A616E]">
                No custom scholar timeline nodes submitted yet. Contributions added in the Timeline &amp; Lab module appear here for moderation.
              </p>
            ) : (
              <div className="space-y-3">
                {customTimelineEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="p-4 bg-[#F9F7F2] border border-[#E4DDD0] rounded-md flex items-start justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-mono text-[#78350F]">{ev.dateDisplay}</p>
                      <p className="font-semibold text-[#0F2040]">{ev.title}</p>
                      <p className="text-[#5A616E] mt-0.5">{ev.archiveCitation}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${ev.title}`}
                      onClick={() => onRemoveCustomTimelineEvent(ev.id)}
                      className="p-1.5 text-red-700 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
