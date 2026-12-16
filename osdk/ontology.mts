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

export const objBunkenRecord = defineObject({
  apiName: "BunkenRecord",
  displayName: "Bibliographic Record",
  pluralDisplayName: "Bibliographic Records",
  description: "A discovered public library or archive record subject to cross-scheme reconciliation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRegistry: str(),
    title: str(),
    publicationYear: int(),
    discoveryTimestamp: ts(),
    reconciliationStatus: str(),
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

export const objIdentifierScheme = defineObject({
  apiName: "IdentifierScheme",
  displayName: "Identifier Scheme",
  pluralDisplayName: "Identifier Schemes",
  description: "A registered bibliographic identifier scheme such as NDL, NCID, LCCN, OCLC, VIAF, ISBN, DOI, or ARK.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    schemeCode: str(),
    schemeUri: str(),
    registrationTimestamp: ts(),
    active: bool(),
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

export const objIdentifierAssignment = defineObject({
  apiName: "IdentifierAssignment",
  displayName: "Identifier Assignment",
  pluralDisplayName: "Identifier Assignments",
  description: "A concrete identifier value assigned to a bibliographic record under a specific scheme.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    identifierValue: str(),
    assignedTimestamp: ts(),
    confidenceScore: dbl(),
    verified: bool(),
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

export const objKnowledgeBoundary = defineObject({
  apiName: "KnowledgeBoundary",
  displayName: "Knowledge Boundary",
  pluralDisplayName: "Knowledge Boundarys",
  description: "A governed boundary that constrains the bibliographic knowledge scope of the actor, separating it from religious Charter and Council domains.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundaryScope: str(),
    enforcementEnabled: bool(),
    lastEnforcementTimestamp: ts(),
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

export const objReconciliationEvent = defineObject({
  apiName: "ReconciliationEvent",
  displayName: "Reconciliation Event",
  pluralDisplayName: "Reconciliation Events",
  description: "An auditable event capturing a cross-scheme identifier reconciliation attempt or outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    outcome: str(),
    matchCount: int(),
    conflictCount: int(),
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

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "The governed manifest document describing the actor's identity, capabilities, and compatibility identities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestVersion: str(),
    didIdentity: str(),
    compatibilityIdentities: str(),
    lastUpdatedTimestamp: ts(),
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

export const linkRecordHasIdentifierAssignment = defineLink({
  apiName: "recordHasIdentifierAssignment",
  one: {
    object: objBunkenRecord,
    metadata: {
      apiName: "identifierAssignments",
      displayName: "identifierAssignments",
      pluralDisplayName: "identifierAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentifierAssignment,
    metadata: {
      apiName: "parentRecord",
      displayName: "parentRecord",
      pluralDisplayName: "parentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentifierAssignmentBelongsToScheme = defineLink({
  apiName: "identifierAssignmentBelongsToScheme",
  one: {
    object: objIdentifierAssignment,
    metadata: {
      apiName: "scheme",
      displayName: "scheme",
      pluralDisplayName: "scheme",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentifierScheme,
    metadata: {
      apiName: "assignments",
      displayName: "assignments",
      pluralDisplayName: "assignments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordHasReconciliationEvent = defineLink({
  apiName: "recordHasReconciliationEvent",
  one: {
    object: objBunkenRecord,
    metadata: {
      apiName: "reconciliationEvents",
      displayName: "reconciliationEvents",
      pluralDisplayName: "reconciliationEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReconciliationEvent,
    metadata: {
      apiName: "parentRecord",
      displayName: "parentRecord",
      pluralDisplayName: "parentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKnowledgeBoundaryGovernsRecord = defineLink({
  apiName: "knowledgeBoundaryGovernsRecord",
  one: {
    object: objKnowledgeBoundary,
    metadata: {
      apiName: "governedRecordsList",
      displayName: "governedRecordsList",
      pluralDisplayName: "governedRecordsList",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBunkenRecord,
    metadata: {
      apiName: "governingBoundary",
      displayName: "governingBoundary",
      pluralDisplayName: "governingBoundary",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManifestDefinesBoundary = defineLink({
  apiName: "actorManifestDefinesBoundary",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "definedBoundaries",
      displayName: "definedBoundaries",
      pluralDisplayName: "definedBoundaries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKnowledgeBoundary,
    metadata: {
      apiName: "definingManifest",
      displayName: "definingManifest",
      pluralDisplayName: "definingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "actorBunkenBibliographicKnowledgeToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "actorBunkenBibliographicKnowledgeGovernedRecords",
      displayName: "actorBunkenBibliographicKnowledgeGovernedRecords",
      pluralDisplayName: "actorBunkenBibliographicKnowledgeGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBunkenRecord,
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
  apiName: "actorBunkenBibliographicKnowledgeToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "actorBunkenBibliographicKnowledgeDomainItems",
      displayName: "actorBunkenBibliographicKnowledgeDomainItems",
      pluralDisplayName: "actorBunkenBibliographicKnowledgeDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBunkenRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDiscoverBunkenRecord = defineCreateObjectAction({
  objectType: objBunkenRecord,
  apiName: "discover-bunken-record",
  displayName: "Discover Bibliographic Record",
  description: "Creates a new BunkenRecord from an external library or archive source, initiating the discovery pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRegistry: reqStr(),
    title: reqStr(),
    publicationYear: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterIdentifierScheme = defineCreateObjectAction({
  objectType: objIdentifierScheme,
  apiName: "register-identifier-scheme",
  displayName: "Register Identifier Scheme",
  description: "Registers a new bibliographic identifier scheme (NDL, NCID, LCCN, OCLC, VIAF, ISBN, DOI, ARK) into the ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    schemeCode: reqStr(),
    schemeUri: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileIdentifier = defineCreateObjectAction({
  objectType: objIdentifierAssignment,
  apiName: "reconcile-identifier",
  displayName: "Reconcile Identifier",
  description: "Attempts cross-scheme reconciliation of an identifier assignment against known schemes and records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    identifierValue: reqStr(),
    assignedTimestamp: reqTs(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceKnowledgeBoundary = defineCreateObjectAction({
  objectType: objKnowledgeBoundary,
  apiName: "enforce-knowledge-boundary",
  displayName: "Enforce Knowledge Boundary",
  description: "Evaluates and enforces the bibliographic knowledge boundary, blocking out-of-scope operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundaryScope: reqStr(),
    enforcementEnabled: reqBool(),
    lastEnforcementTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogReconciliationEvent = defineCreateObjectAction({
  objectType: objReconciliationEvent,
  apiName: "log-reconciliation-event",
  displayName: "Log Reconciliation Event",
  description: "Appends an auditable reconciliation event capturing match/conflict outcomes for a bibliographic record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    outcome: reqStr(),
    matchCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateActorManifest = defineCreateObjectAction({
  objectType: objActorManifest,
  apiName: "update-actor-manifest",
  displayName: "Update Actor Manifest",
  description: "Updates the actor manifest with new compatibility identities, capabilities, or version changes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestVersion: reqStr(),
    didIdentity: reqStr(),
    compatibilityIdentities: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
