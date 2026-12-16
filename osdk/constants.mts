export const REPO_FULL_NAME = "cloud-itonami/app-itonami-actor-bunken" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-actor-bunken-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.actorbunkenbibliographicknowledge" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiActorBunken" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bunken Bibliographic Knowledge Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for discovering, reconciling, and boundary-enforcing bibliographic records across NDL, NCID, LCCN, OCLC, VIAF, ISBN, DOI, and ARK identifier schemes." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "actorBunkenBibliographicKnowledgeToRepositoryAnchor",
    "fromObject": "BunkenRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "actorBunkenBibliographicKnowledgeToCanonicalParent",
    "fromObject": "BunkenRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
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
  "KnowledgeBoundary": "entityId",
  "ReconciliationEvent": "entityId",
  "ActorManifest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "discover-bunken-record": {
    "objectType": "BunkenRecord",
    "primaryKey": "entityId"
  },
  "register-identifier-scheme": {
    "objectType": "IdentifierScheme",
    "primaryKey": "entityId"
  },
  "reconcile-identifier": {
    "objectType": "IdentifierAssignment",
    "primaryKey": "entityId"
  },
  "enforce-knowledge-boundary": {
    "objectType": "KnowledgeBoundary",
    "primaryKey": "entityId"
  },
  "log-reconciliation-event": {
    "objectType": "ReconciliationEvent",
    "primaryKey": "entityId"
  },
  "update-actor-manifest": {
    "objectType": "ActorManifest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
