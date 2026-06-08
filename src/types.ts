export type RiskRating = "Low" | "Medium" | "High";

export type Control = {
  id: string;
  name: string;
  process: string;
  objective: string;
  owner: string;
  frequency: string;
  riskRating: RiskRating;
  system: string;
  testApproach: string;
  requiredEvidence: string[];
};

export type EvidenceStatus = "Requested" | "In Review" | "Needs Clarification" | "Accepted";

export type EvidenceRequest = {
  id: string;
  controlId: string;
  title: string;
  assignee: string;
  status: EvidenceStatus;
  dueDate: string;
  sourceSystem: string;
  sampleSize: number;
  priority: "Standard" | "Elevated" | "Critical";
  agentSummary: string;
  tasks: string[];
  artifact: {
    name: string;
    type: string;
    recordsReviewed: number;
    syntheticSnippet: string;
    observations: string[];
  };
};

export type ExceptionItem = {
  id: string;
  controlId: string;
  title: string;
  severity: RiskRating;
  status: "Open" | "Monitoring" | "Remediated";
  owner: string;
  targetDate: string;
  summary: string;
};
