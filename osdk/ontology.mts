import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2413 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSecurityInstrument = defineObject({
  apiName: "SecurityInstrument",
  displayName: "Security Instrument",
  pluralDisplayName: "Security Instruments",
  description: "A financial security under analysis, carrying its registered valid-ratings scale and known-conflicts set.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tickerSymbol: str(),
    issuerName: str(),
    validRatingsScale: str(),
    knownConflicts: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRatingProposal = defineObject({
  apiName: "RatingProposal",
  displayName: "Rating Proposal",
  pluralDisplayName: "Rating Proposals",
  description: "A proposed rating for a security instrument, validated against the registered valid-ratings scale.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedRating: str(),
    disclosedConflicts: str(),
    rationale: str(),
    submittedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConflictDisclosure = defineObject({
  apiName: "ConflictDisclosure",
  displayName: "Conflict Disclosure",
  pluralDisplayName: "Conflict Disclosures",
  description: "A single disclosed conflict of interest tied to a rating proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conflictType: str(),
    severityLevel: int(),
    disclosedBy: str(),
    disclosedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorSession = defineObject({
  apiName: "AdvisorSession",
  displayName: "Advisor Session",
  pluralDisplayName: "Advisor Sessions",
  description: "A cognitive advisory session in the langgraph pipeline that processes a security instrument through intake, advise, and govern stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionStage: str(),
    analystId: str(),
    startedAt: ts(),
    completedAt: ts(),
    requiresApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "The final decision record produced by the governor, either committing or holding a rating proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorVersion: str(),
    decidedAt: ts(),
    auditTrailRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the audit ledger capturing state transitions and governance actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventSequence: int(),
    eventType: str(),
    payloadHash: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSecurityHasRatingProposal = defineLink({
  apiName: "securityHasRatingProposal",
  one: {
    object: objSecurityInstrument,
    metadata: {
      apiName: "ratingProposals",
      displayName: "ratingProposals",
      pluralDisplayName: "ratingProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRatingProposal,
    metadata: {
      apiName: "securityInstrument",
      displayName: "securityInstrument",
      pluralDisplayName: "securityInstrument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRatingProposalHasConflictDisclosure = defineLink({
  apiName: "ratingProposalHasConflictDisclosure",
  one: {
    object: objRatingProposal,
    metadata: {
      apiName: "conflictDisclosures",
      displayName: "conflictDisclosures",
      pluralDisplayName: "conflictDisclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConflictDisclosure,
    metadata: {
      apiName: "ratingProposal",
      displayName: "ratingProposal",
      pluralDisplayName: "ratingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorSessionProcessesSecurity = defineLink({
  apiName: "advisorSessionProcessesSecurity",
  one: {
    object: objAdvisorSession,
    metadata: {
      apiName: "processedSecurities",
      displayName: "processedSecurities",
      pluralDisplayName: "processedSecurities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecurityInstrument,
    metadata: {
      apiName: "advisorSession",
      displayName: "advisorSession",
      pluralDisplayName: "advisorSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorSessionProducesDecision = defineLink({
  apiName: "advisorSessionProducesDecision",
  one: {
    object: objAdvisorSession,
    metadata: {
      apiName: "producedDecisions",
      displayName: "producedDecisions",
      pluralDisplayName: "producedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "advisorSession",
      displayName: "advisorSession",
      pluralDisplayName: "advisorSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceDecisionRecordedInLedger = defineLink({
  apiName: "governanceDecisionRecordedInLedger",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governanceDecision",
      displayName: "governanceDecision",
      pluralDisplayName: "governanceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitRatingProposal = defineCreateObjectAction({
  objectType: objRatingProposal,
  apiName: "submit-rating-proposal",
  displayName: "Submit Rating Proposal",
  description: "Creates a new rating proposal for a security instrument, validating the proposed rating against the registered valid-ratings scale.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedRating: reqStr(),
    disclosedConflicts: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDiscloseConflict = defineCreateObjectAction({
  objectType: objConflictDisclosure,
  apiName: "disclose-conflict",
  displayName: "Disclose Conflict",
  description: "Records a conflict disclosure against a rating proposal, ensuring the disclosed set is a superset of known conflicts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conflictType: reqStr(),
    severityLevel: reqInt(),
    disclosedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateAdvisorSession = defineCreateObjectAction({
  objectType: objAdvisorSession,
  apiName: "initiate-advisor-session",
  displayName: "Initiate Advisor Session",
  description: "Opens a new cognitive advisory session for a security instrument, entering the intake stage of the langgraph pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionStage: reqStr(),
    analystId: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "render-governance-decision",
  displayName: "Render Governance Decision",
  description: "Produces a commit or hold decision from the governor stage, enforcing rating validity and conflict disclosure invariants.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorVersion: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable event record to the audit ledger with payload hash verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventSequence: reqInt(),
    eventType: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
