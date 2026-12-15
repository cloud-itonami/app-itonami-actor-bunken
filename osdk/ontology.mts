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
  description: "Common governed interface for cloud-itonami/app-itonami-actor-bunken under ADR-2608130100 and ADR-0093.",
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

export const objBunkenRecord = defineObject({
  apiName: "BunkenRecord",
  displayName: "Bibliographic Record",
  pluralDisplayName: "Bibliographic Records",
  description: "A canonical bibliographic record discovered or reconciled by the actor-bunken knowledge boundary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    creator: str(),
    publicationYear: int(),
    languageCode: str(),
    lastReconciledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentifierScheme = defineObject({
  apiName: "IdentifierScheme",
  displayName: "Identifier Scheme",
  pluralDisplayName: "Identifier Schemes",
  description: "A named bibliographic identifier scheme such as NDL, NCID, LCCN, OCLC, VIAF, ISBN, DOI, or ARK.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    schemeCode: str(),
    schemeName: str(),
    issuingAuthority: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentifierAssignment = defineObject({
  apiName: "IdentifierAssignment",
  displayName: "Identifier Assignment",
  pluralDisplayName: "Identifier Assignments",
  description: "A specific identifier value assigned to a bibliographic record under a particular scheme.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    identifierValue: str(),
    assignedAt: ts(),
    confidenceScore: dbl(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReconciliationEvent = defineObject({
  apiName: "ReconciliationEvent",
  displayName: "Reconciliation Event",
  pluralDisplayName: "Reconciliation Events",
  description: "An event capturing a cross-source reconciliation attempt or success for bibliographic records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceSystem: str(),
    outcome: str(),
    matchCount: int(),
    occurredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "The governed manifest artifact that declares the actor-bunken knowledge boundary and its DID identity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didValue: str(),
    manifestVersion: str(),
    isCanonical: bool(),
    lastUpdatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKnowledgeBoundary = defineObject({
  apiName: "KnowledgeBoundary",
  displayName: "Knowledge Boundary",
  pluralDisplayName: "Knowledge Boundarys",
  description: "A declared boundary that scopes the bibliographic knowledge owned by the actor, separating it from other governance domains.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundaryName: str(),
    scopeDescription: str(),
    exclusions: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRecordHasIdentifier = defineLink({
  apiName: "recordHasIdentifier",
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

export const linkIdentifierUnderScheme = defineLink({
  apiName: "identifierUnderScheme",
  one: {
    object: objIdentifierAssignment,
    metadata: {
      apiName: "schemeAssignments",
      displayName: "schemeAssignments",
      pluralDisplayName: "schemeAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentifierScheme,
    metadata: {
      apiName: "parentScheme",
      displayName: "parentScheme",
      pluralDisplayName: "parentScheme",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordTriggeredEvent = defineLink({
  apiName: "recordTriggeredEvent",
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

export const linkManifestDefinesBoundary = defineLink({
  apiName: "manifestDefinesBoundary",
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
      apiName: "parentManifest",
      displayName: "parentManifest",
      pluralDisplayName: "parentManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBoundaryCoversRecord = defineLink({
  apiName: "boundaryCoversRecord",
  one: {
    object: objKnowledgeBoundary,
    metadata: {
      apiName: "coveredRecords",
      displayName: "coveredRecords",
      pluralDisplayName: "coveredRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBunkenRecord,
    metadata: {
      apiName: "parentBoundary",
      displayName: "parentBoundary",
      pluralDisplayName: "parentBoundary",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDiscoverBunkenRecord = defineCreateObjectAction({
  objectType: objBunkenRecord,
  apiName: "discover-bunken-record",
  displayName: "Discover Bibliographic Record",
  description: "Creates a new bibliographic record from an external source discovery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    creator: reqStr(),
    publicationYear: reqInt(),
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
  description: "Updates the confidence score and verification status of an identifier assignment after cross-source reconciliation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    identifierValue: reqStr(),
    assignedAt: reqTs(),
    confidenceScore: reqDbl(),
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
  description: "Registers a new identifier scheme for use in bibliographic reconciliation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    schemeCode: reqStr(),
    schemeName: reqStr(),
    issuingAuthority: reqStr(),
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
  description: "Records a reconciliation attempt or outcome against an external source system.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceSystem: reqStr(),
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
  description: "Updates the DID value or version of the actor-bunken manifest artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didValue: reqStr(),
    manifestVersion: reqStr(),
    isCanonical: reqBool(),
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
  description: "Toggles enforcement of a knowledge boundary to include or exclude governance domains.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundaryName: reqStr(),
    scopeDescription: reqStr(),
    exclusions: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
