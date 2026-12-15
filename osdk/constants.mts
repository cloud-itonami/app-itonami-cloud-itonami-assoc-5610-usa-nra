export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-5610-usa-nra" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-56-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nrarestaurantindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc5610UsaNr" as const;
export const ONTOLOGY_DISPLAY_NAME = "Restaurant Industry Rule Catalog — National Restaurant Association" as const;
export const ONTOLOGY_SUMMARY = "Ontology for cataloging, tracking, and governing industry rule/policy statements issued by the National Restaurant Association (NRA) under ISIC 5610 (restaurants and mobile food service activities)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/nra-restaurant-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRuleStatement": "entityId",
  "ComplianceObligation": "entityId",
  "RestaurantOperator": "entityId",
  "AuditLedgerEntry": "entityId",
  "PolicyRevision": "entityId",
  "AssociationGovernanceBody": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-rule-statement": {
    "objectType": "IndustryRuleStatement",
    "primaryKey": "entityId"
  },
  "revise-policy-statement": {
    "objectType": "PolicyRevision",
    "primaryKey": "entityId"
  },
  "verify-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "register-restaurant-operator": {
    "objectType": "RestaurantOperator",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
