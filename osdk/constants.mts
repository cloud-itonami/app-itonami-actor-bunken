export const REPO_FULL_NAME = "cloud-itonami/app-itonami-actor-bunken" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-actor-bunken-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.actorbunkenbibliographicknowledge" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiActorBunken" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bunken Bibliographic Knowledge Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for discovering, reconciling, and governing bibliographic records across national and international library identifier schemes (NDL, NCID, LCCN, OCLC, VIAF, ISBN, DOI, ARK)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/actor-bunken-bibliographic-knowledge-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BunkenRecord": "entityId",
  "IdentifierScheme": "entityId",
  "IdentifierAssignment": "entityId",
  "ReconciliationEvent": "entityId",
  "ActorManifest": "entityId",
  "KnowledgeBoundary": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "discover-bunken-record": {
    "objectType": "BunkenRecord",
    "primaryKey": "entityId"
  },
  "reconcile-identifier": {
    "objectType": "IdentifierAssignment",
    "primaryKey": "entityId"
  },
  "register-identifier-scheme": {
    "objectType": "IdentifierScheme",
    "primaryKey": "entityId"
  },
  "log-reconciliation-event": {
    "objectType": "ReconciliationEvent",
    "primaryKey": "entityId"
  },
  "update-actor-manifest": {
    "objectType": "ActorManifest",
    "primaryKey": "entityId"
  },
  "enforce-knowledge-boundary": {
    "objectType": "KnowledgeBoundary",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
