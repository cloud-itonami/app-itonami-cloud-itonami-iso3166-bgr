export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-bgr" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bgrmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Bgr" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bulgaria Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service covering Bulgarian procurement registration, business/tax registration, and regulatory-compliance governance under ISO 3166 BG" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bgr-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementTender": "tenderId",
  "OperatorEntity": "operatorId",
  "ComplianceRule": "ruleId",
  "RegistrationRecord": "registrationId",
  "ComplianceAudit": "auditId",
  "ProcurementPhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "operatorId"
  },
  "submit-tender-participation": {
    "objectType": "ProcurementTender",
    "primaryKey": "tenderId"
  },
  "run-compliance-audit": {
    "objectType": "ComplianceAudit",
    "primaryKey": "auditId"
  },
  "file-registration-record": {
    "objectType": "RegistrationRecord",
    "primaryKey": "registrationId"
  },
  "update-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
