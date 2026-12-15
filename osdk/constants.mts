export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5419" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-541-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.protectiveservicesisco5419" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5419" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Protective Services Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for an independent protective services practice where a patrol-support robot manages post-check logs, incident reports, and assignment records under human oversight for ISCO-08" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/protective-services-isco-5419-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PatrolAssignment": "entityId",
  "PostCheckLog": "entityId",
  "IncidentReport": "entityId",
  "ProtectiveGovernorPolicy": "entityId",
  "RobotUnit": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-patrol-assignment": {
    "objectType": "PatrolAssignment",
    "primaryKey": "entityId"
  },
  "log-post-check": {
    "objectType": "PostCheckLog",
    "primaryKey": "entityId"
  },
  "file-incident-report": {
    "objectType": "IncidentReport",
    "primaryKey": "entityId"
  },
  "approve-governor-action": {
    "objectType": "ProtectiveGovernorPolicy",
    "primaryKey": "entityId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
