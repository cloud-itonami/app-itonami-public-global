export const REPO_FULL_NAME = "cloud-itonami/app-itonami-public-global" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-public-global-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.globalresourceflow" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPublicGlobal" as const;
export const ONTOLOGY_DISPLAY_NAME = "Global Resource Flow Intelligence" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking, visualizing, and analyzing worldwide resource flows, citation integrity, and systems-thinking models across the Global Resource Flow Intelligence Platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/global-resource-flow-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResourceRecord": "entityId",
  "ResourceFlow": "entityId",
  "CitationReceipt": "entityId",
  "SystemModel": "entityId",
  "MilestoneRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-citation-status": {
    "objectType": "CitationReceipt",
    "primaryKey": "entityId"
  },
  "refresh-resource-stats": {
    "objectType": "ResourceRecord",
    "primaryKey": "entityId"
  },
  "promote-milestone": {
    "objectType": "MilestoneRecord",
    "primaryKey": "entityId"
  },
  "revise-system-model": {
    "objectType": "SystemModel",
    "primaryKey": "entityId"
  },
  "backfill-flow-year": {
    "objectType": "ResourceFlow",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
