export type ScenarioType = "general" | "product" | "research" | "writing" | "business";

export type ProjectStatus =
  | "draft"
  | "concepts_extracted"
  | "concepts_confirmed"
  | "diagnosis_completed"
  | "report_generated";

export type DiagnosisStep = "input" | "concepts" | "results" | "report";

export type ConceptLayer = "object" | "method" | "meta" | "meta_meta" | "unknown";
export type ConceptSource = "user_explicit" | "ai_extracted" | "user_added" | "candidate_accepted";
export type ConceptStatus = "draft" | "confirmed" | "deleted";

export type VoidType = "bridge" | "symmetry" | "mechanism" | "causal" | "meta" | "unknown";
export type CandidateStatus = "suggested" | "accepted" | "rejected";

export interface Project {
  id: string;
  title?: string;
  goal: string;
  existingConceptsInput?: string;
  currentConfusion?: string;
  scenarioType: ScenarioType;
  status: ProjectStatus;
  projectSummary?: string;
  initialObservation?: string;
}

export interface Concept {
  id: string;
  name: string;
  description: string;
  source: ConceptSource;
  status: ConceptStatus;
  layer: ConceptLayer;
  confidence?: number;
  sourceQuote?: string;
}

export interface Candidate {
  id: string;
  name: string;
  description: string;
  whyNeeded: string;
  connectsTo: string[];
  actionSuggestion: string;
  status: CandidateStatus;
}

export interface ConceptVoid {
  id: string;
  title: string;
  voidType: VoidType;
  severity: number;
  explanation: string;
  consequenceIfMissing?: string;
  relatedConcepts: string[];
  candidates: Candidate[];
}

export interface Diagnosis {
  overallDiagnosis: string;
  nextSteps: string[];
}

export interface Report {
  id: string;
  title: string;
  markdown: string;
}

export interface ApiResponse<T> {
  ok: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
  meta: {
    request_id: string;
  };
}

