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
  description: "Common governed interface for cloud-itonami/app-itonami-public-global under ADR-2608130100 and ADR-0093.",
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

export const objResourceRecord = defineObject({
  apiName: "ResourceRecord",
  displayName: "Resource Record",
  pluralDisplayName: "Resource Records",
  description: "A tracked global resource entity with metadata, classification, and regional distribution statistics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resourceName: str(),
    resourceCategory: str(),
    annualVolume: dbl(),
    isDepleting: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResourceFlow = defineObject({
  apiName: "ResourceFlow",
  displayName: "Resource Flow",
  pluralDisplayName: "Resource Flows",
  description: "A time-series flow record connecting a resource to a region or downstream consumer, used for graph rendering and timeline analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flowVolume: dbl(),
    flowYear: int(),
    sourceRegion: str(),
    targetRegion: str(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationReceipt = defineObject({
  apiName: "CitationReceipt",
  displayName: "Citation Receipt",
  pluralDisplayName: "Citation Receipts",
  description: "A dated receipt documenting citation verification status for a resource or flow record, including provenance and integrity checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    receiptDate: ts(),
    citationStatus: str(),
    sourceUrl: str(),
    isVerified: bool(),
    verificationAttemptCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSystemModel = defineObject({
  apiName: "SystemModel",
  displayName: "System Model",
  pluralDisplayName: "System Models",
  description: "A systems-thinking model that captures feedback loops, stock-and-flow structures, and causal relationships within a resource domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    modelDescription: str(),
    feedbackLoopCount: int(),
    isDynamic: bool(),
    lastRevised: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMilestoneRecord = defineObject({
  apiName: "MilestoneRecord",
  displayName: "Milestone Record",
  pluralDisplayName: "Milestone Records",
  description: "A scheduled milestone or checkpoint tracked in the project scheduler, representing a deliverable or verification gate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    milestoneName: str(),
    targetDate: ts(),
    isCompleted: bool(),
    completionRatio: dbl(),
    waveNumber: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkResourceHasFlow = defineLink({
  apiName: "resourceHasFlow",
  one: {
    object: objResourceRecord,
    metadata: {
      apiName: "resourceRecord",
      displayName: "resourceRecord",
      pluralDisplayName: "resourceRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceFlow,
    metadata: {
      apiName: "flowRecords",
      displayName: "flowRecords",
      pluralDisplayName: "flowRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlowHasCitation = defineLink({
  apiName: "flowHasCitation",
  one: {
    object: objResourceFlow,
    metadata: {
      apiName: "flowRecord",
      displayName: "flowRecord",
      pluralDisplayName: "flowRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationReceipt,
    metadata: {
      apiName: "citationReceipts",
      displayName: "citationReceipts",
      pluralDisplayName: "citationReceipts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSystemModelCoversResource = defineLink({
  apiName: "systemModelCoversResource",
  one: {
    object: objSystemModel,
    metadata: {
      apiName: "systemModel",
      displayName: "systemModel",
      pluralDisplayName: "systemModel",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceRecord,
    metadata: {
      apiName: "coveredResources",
      displayName: "coveredResources",
      pluralDisplayName: "coveredResources",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMilestoneTracksReceipt = defineLink({
  apiName: "milestoneTracksReceipt",
  one: {
    object: objMilestoneRecord,
    metadata: {
      apiName: "milestoneRecord",
      displayName: "milestoneRecord",
      pluralDisplayName: "milestoneRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationReceipt,
    metadata: {
      apiName: "trackedReceipts",
      displayName: "trackedReceipts",
      pluralDisplayName: "trackedReceipts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResourceRecordInSystem = defineLink({
  apiName: "resourceRecordInSystem",
  one: {
    object: objResourceRecord,
    metadata: {
      apiName: "resourceRecordViaResourceRecordInSystem",
      displayName: "resourceRecordViaResourceRecordInSystem",
      pluralDisplayName: "resourceRecordViaResourceRecordInSystem",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSystemModel,
    metadata: {
      apiName: "systemModels",
      displayName: "systemModels",
      pluralDisplayName: "systemModels",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyCitationStatus = defineCreateObjectAction({
  objectType: objCitationReceipt,
  apiName: "verify-citation-status",
  displayName: "Verify Citation Status",
  description: "Re-runs automated citation verification against the source URL and updates the verification status, attempt count, and isVerified flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    receiptDate: reqTs(),
    citationStatus: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshResourceStats = defineCreateObjectAction({
  objectType: objResourceRecord,
  apiName: "refresh-resource-stats",
  displayName: "Refresh Resource Statistics",
  description: "Triggers a data pipeline refresh to update annual volume, depletion status, and last-updated timestamp for the resource record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    resourceName: reqStr(),
    resourceCategory: reqStr(),
    annualVolume: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteMilestone = defineCreateObjectAction({
  objectType: objMilestoneRecord,
  apiName: "promote-milestone",
  displayName: "Promote Milestone",
  description: "Marks a milestone as completed and advances the completion ratio to 1.0, updating the target date tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    milestoneName: reqStr(),
    targetDate: reqTs(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviseSystemModel = defineCreateObjectAction({
  objectType: objSystemModel,
  apiName: "revise-system-model",
  displayName: "Revise System Model",
  description: "Increments the feedback loop count, toggles dynamic mode, and stamps the last-revised timestamp for the system model.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    modelDescription: reqStr(),
    feedbackLoopCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBackfillFlowYear = defineCreateObjectAction({
  objectType: objResourceFlow,
  apiName: "backfill-flow-year",
  displayName: "Backfill Flow Year",
  description: "Creates or updates a flow record for a specified year, recalculating confidence score and volume estimates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flowVolume: reqDbl(),
    flowYear: reqInt(),
    sourceRegion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
