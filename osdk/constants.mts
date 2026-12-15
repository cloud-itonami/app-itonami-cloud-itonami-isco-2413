export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2413" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-241-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityfinancialanalysis" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2413" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Financial Analysis Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 2413 Financial Analysts ontology governing security rating, conflict disclosure, and advisory decision workflows for community-level financial transparency." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-financial-analysis-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SecurityInstrument": "entityId",
  "RatingProposal": "entityId",
  "ConflictDisclosure": "entityId",
  "AdvisorSession": "entityId",
  "GovernanceDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-rating-proposal": {
    "objectType": "RatingProposal",
    "primaryKey": "entityId"
  },
  "disclose-conflict": {
    "objectType": "ConflictDisclosure",
    "primaryKey": "entityId"
  },
  "initiate-advisor-session": {
    "objectType": "AdvisorSession",
    "primaryKey": "entityId"
  },
  "render-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
