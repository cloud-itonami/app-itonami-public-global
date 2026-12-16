import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objResourceRecord = defineObject({
  apiName: "ResourceRecord",
  displayName: "Resource Record",
  pluralDisplayName: "Resource Records",
  description: "A globally catalogued natural or synthetic resource tracked across regions and years.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resourceName: str(),
    resourceCategory: str(),
    regionCode: str(),
    discoveryYear: int(),
    estimatedReserve: dbl(),
    isDepleted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResourceFlow = defineObject({
  apiName: "ResourceFlow",
  displayName: "Resource Flow",
  pluralDisplayName: "Resource Flows",
  description: "A time-series flow record connecting a resource to a region and year, used for visualization and trend analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flowYear: int(),
    sourceRegion: str(),
    sinkRegion: str(),
    volume: dbl(),
    confidence: dbl(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSystemModel = defineObject({
  apiName: "SystemModel",
  displayName: "System Model",
  pluralDisplayName: "System Models",
  description: "A systems-thinking model that captures feedback loops, stocks, and flows within a resource domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    modelVersion: str(),
    feedbackLoopCount: int(),
    totalStock: dbl(),
    isArchived: bool(),
    revisionDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMilestoneRecord = defineObject({
  apiName: "MilestoneRecord",
  displayName: "Milestone Record",
  pluralDisplayName: "Milestone Records",
  description: "A tracked milestone in the project lifecycle, used for scheduler and governance tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    milestoneName: str(),
    targetDate: ts(),
    completionDate: ts(),
    status: str(),
    priority: int(),
    isBlocked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationReceipt = defineObject({
  apiName: "CitationReceipt",
  displayName: "Citation Receipt",
  pluralDisplayName: "Citation Receipts",
  description: "A provenance receipt linking a data point or flow to an external source, with verification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    verificationStatus: str(),
    digestHash: str(),
    isVerified: bool(),
    receiptDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkResourceFlowForRecord = defineLink({
  apiName: "resourceFlowForRecord",
  one: {
    object: objResourceRecord,
    metadata: {
      apiName: "flowRecords",
      displayName: "flowRecords",
      pluralDisplayName: "flowRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceFlow,
    metadata: {
      apiName: "parentResource",
      displayName: "parentResource",
      pluralDisplayName: "parentResource",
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
      apiName: "coveredResources",
      displayName: "coveredResources",
      pluralDisplayName: "coveredResources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceRecord,
    metadata: {
      apiName: "governingModel",
      displayName: "governingModel",
      pluralDisplayName: "governingModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMilestoneTracksModel = defineLink({
  apiName: "milestoneTracksModel",
  one: {
    object: objMilestoneRecord,
    metadata: {
      apiName: "trackedModels",
      displayName: "trackedModels",
      pluralDisplayName: "trackedModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSystemModel,
    metadata: {
      apiName: "trackingMilestone",
      displayName: "trackingMilestone",
      pluralDisplayName: "trackingMilestone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCitationReceiptForFlow = defineLink({
  apiName: "citationReceiptForFlow",
  one: {
    object: objResourceFlow,
    metadata: {
      apiName: "citationReceipts",
      displayName: "citationReceipts",
      pluralDisplayName: "citationReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationReceipt,
    metadata: {
      apiName: "citedFlow",
      displayName: "citedFlow",
      pluralDisplayName: "citedFlow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCitationReceiptForRecord = defineLink({
  apiName: "citationReceiptForRecord",
  one: {
    object: objResourceRecord,
    metadata: {
      apiName: "citationReceipts",
      displayName: "citationReceipts",
      pluralDisplayName: "citationReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationReceipt,
    metadata: {
      apiName: "citedRecord",
      displayName: "citedRecord",
      pluralDisplayName: "citedRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "globalResourceFlowToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "globalResourceFlowGovernedRecords",
      displayName: "globalResourceFlowGovernedRecords",
      pluralDisplayName: "globalResourceFlowGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "globalResourceFlowToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "globalResourceFlowDomainItems",
      displayName: "globalResourceFlowDomainItems",
      pluralDisplayName: "globalResourceFlowDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionBackfillFlowYear = defineCreateObjectAction({
  objectType: objResourceFlow,
  apiName: "backfill-flow-year",
  displayName: "Backfill Flow Year",
  description: "Backfills missing flow records for a specified year by inferring volumes from adjacent years and regional statistics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flowYear: reqInt(),
    sourceRegion: reqStr(),
    sinkRegion: reqStr(),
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
  description: "Advances a milestone from pending or in-progress to completed, recording the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    milestoneName: reqStr(),
    targetDate: reqTs(),
    completionDate: reqTs(),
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
  description: "Recalculates estimated reserve and depletion status for a resource record based on the latest flow data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    resourceName: reqStr(),
    resourceCategory: reqStr(),
    regionCode: reqStr(),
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
  description: "Creates a new version of a system model by updating feedback loops, stocks, and flows while preserving the prior version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    modelVersion: reqStr(),
    feedbackLoopCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCitationStatus = defineCreateObjectAction({
  objectType: objCitationReceipt,
  apiName: "verify-citation-status",
  displayName: "Verify Citation Status",
  description: "Re-fetches the cited source URL, compares the digest hash, and updates the verification status accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    retrievedAt: reqTs(),
    verificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
