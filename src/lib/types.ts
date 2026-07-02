// Shared types mirroring supabase/schema.sql.

export const INCIDENT_TYPES = [
  "harassment",
  "doxxing",
  "phishing",
  "scam",
  "account_compromise",
  "stalking",
  "impersonation",
  "other",
] as const;
export type IncidentType = (typeof INCIDENT_TYPES)[number];

export const SEVERITY_LEVELS = ["low", "medium", "high", "critical"] as const;
export type Severity = (typeof SEVERITY_LEVELS)[number];

export const INCIDENT_STATUSES = ["new", "in_progress", "resolved"] as const;
export type IncidentStatus = (typeof INCIDENT_STATUSES)[number];

export interface FirstResponse {
  summary: string;
  steps: string[];
  source: "ai" | "fallback";
}

export interface Incident {
  id: string;
  user_id: string;
  type: IncidentType;
  description: string;
  severity: Severity;
  status: IncidentStatus;
  ai_first_response: FirstResponse | null;
  classified_by: "ai" | "fallback";
  created_at: string;
  updated_at: string;
}

// Human-readable labels for the UI.
export const INCIDENT_TYPE_LABELS: Record<IncidentType, string> = {
  harassment: "Online harassment",
  doxxing: "Doxxing (personal info exposed)",
  phishing: "Phishing",
  scam: "Scam / fraud",
  account_compromise: "Hacked / compromised account",
  stalking: "Online stalking",
  impersonation: "Impersonation / fake account",
  other: "Something else",
};
