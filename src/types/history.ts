export type LanguageCode = "en" | "fr" | "rw" | "sw";

export type AppSection =
  | "home"
  | "academy"
  | "research"
  | "practice"
  | "jobs"
  | "historian"
  | "portfolio";

export type HistoryCategory =
  | "African History"
  | "World History"
  | "Ancient Civilizations"
  | "Political & Economic"
  | "Military History"
  | "Social & Cultural"
  | "Modern & Contemporary";

export type PathwayLevel = 1 | 2 | 3 | 4 | 5;

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CourseLesson {
  id: string;
  title: string;
  durationMinutes: number;
  summary: string;
  readingText: string;
  primaryCitation: string;
  distinctionNote: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  category: HistoryCategory;
  level: PathwayLevel;
  levelTitle: string;
  regionFocus: string;
  durationHours: number;
  instructor: string;
  institution: string;
  overview: string;
  learningObjectives: string[];
  lessons: CourseLesson[];
  examQuestions: QuizQuestion[];
  passingScorePercent: number;
}

export interface TimelineEvent {
  id: string;
  yearSort: number;
  dateDisplay: string;
  era: "Ancient" | "Medieval & Pre-Colonial" | "Early Modern" | "Modern" | "Contemporary";
  region: "Rwanda & East Africa" | "Africa" | "Global";
  title: string;
  summary: string;
  verifiedConsensus: string;
  historiographicalDebate: string;
  archiveCitation: string;
}

export interface ArchiveDocument {
  id: string;
  accessionNumber: string;
  title: string;
  sourceType: "Primary" | "Secondary";
  origin: string;
  dateCreated: string;
  repository: string;
  languageOriginal: string;
  excerptOriginal: string;
  excerptEnglish: string;
  provenanceNotes: string;
  limitationsOrBias: string;
  citationChicago: string;
  citationApa: string;
}

export interface PracticeScenario {
  id: string;
  code: string;
  title: string;
  careerAlignment: string;
  difficulty: "Foundational" | "Intermediate" | "Field Specialist";
  durationMinutes: number;
  instructions: string;
  learningObjectives: string[];
  evaluationCriteria: string[];
  artifactOrBrief: string;
  sampleFields: {
    label: string;
    placeholder: string;
  }[];
  interactiveStratigraphy?: {
    layer: string;
    depthCm: string;
    soilDescription: string;
    finds: string;
    correctPeriod: string;
  }[];
}

export interface HeritageSite {
  id: string;
  name: string;
  location: string;
  country: string;
  era: string;
  unescoOrNationalStatus: string;
  conservationPriority: string;
  tourGuideTrainingFocus: string;
  virtualTourStops: {
    stopNumber: string;
    title: string;
    interpretationScript: string;
  }[];
}

export interface CareerPathway {
  id: string;
  roleTitle: string;
  domain: string;
  practicalTrainingFocus: string;
  educationalPreparation: string;
  legalOrAccreditationRequirements: string;
  keyEmployers: string[];
  entrySalaryRange: string;
}

export type OpportunityType = "Paid Role" | "Internship" | "Fellowship" | "Volunteer";

export interface JobListing {
  id: string;
  title: string;
  employer: string;
  employerVerified: boolean;
  location: string;
  country: string;
  workMode: "On-site" | "Hybrid" | "Remote";
  opportunityType: OpportunityType;
  compensation: string;
  deadline: string;
  careerTrack: string;
  summary: string;
  requirements: string[];
  isUserPosted?: boolean;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  employer: string;
  applicantName: string;
  appliedAt: string;
  status: "Submitted" | "Shortlisted" | "Interview Stage";
  coverNote: string;
}

export interface CertificateRecord {
  id: string;
  certificateNumber: string;
  courseId: string;
  courseTitle: string;
  levelTitle: string;
  scorePercent: number;
  issuedAt: string;
  holderName: string;
  disclaimer: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  priceRwf: string;
  priceUsdEquiv: string;
  billingNote: string;
  audience: string;
  features: string[];
}

export interface HistorianStructuredResponse {
  title: string;
  modeLabel: string;
  executiveSummary: string;
  verifiedFacts: { statement: string; citation: string }[];
  disputedInterpretations: {
    debateTopic: string;
    perspectives: string;
    citation: string;
  }[];
  historicalUncertainties: string[];
  timelineMarkers: { dateLabel: string; event: string }[];
  practicalApplication: string;
  sources: { reference: string; sourceType: string }[];
}

export interface PracticeEvaluationResponse {
  readinessLevel: string;
  scorePercent: number;
  strengths: string[];
  improvements: string[];
  archivalGuidance: string;
}

export interface ScholarProfile {
  fullName: string;
  location: string;
  headline: string;
  education: string;
  practicalSkills: string[];
  languages: string;
  cvSummary: string;
  activePlanId: string;
}
