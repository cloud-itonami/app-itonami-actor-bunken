import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceKnowledgeBoundary {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundaryScope: {
      displayName: 'BoundaryScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enforcementEnabled: {
      displayName: 'EnforcementEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastEnforcementTimestamp: {
      displayName: 'LastEnforcementTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Evaluates and enforces the bibliographic knowledge boundary, blocking out-of-scope operations.
   */
  export interface Params {
    readonly boundaryScope: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastEnforcementTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates and enforces the bibliographic knowledge boundary, blocking out-of-scope operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceKnowledgeBoundary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceKnowledgeBoundary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates and enforces the bibliographic knowledge boundary, blocking out-of-scope operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} boundaryScope
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} enforcementEnabled
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastEnforcementTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceKnowledgeBoundary extends ActionDefinition<enforceKnowledgeBoundary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceKnowledgeBoundary';
    description: 'Evaluates and enforces the bibliographic knowledge boundary, blocking out-of-scope operations.';
    displayName: 'Enforce Knowledge Boundary';
    modifiedEntities: {
      KnowledgeBoundary: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceKnowledgeBoundary.ParamsDefinition;
    rid: 'ri.action.enforce-knowledge-boundary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-knowledge-boundary';

    signatures: enforceKnowledgeBoundary.Signatures;
  };
  apiName: 'enforceKnowledgeBoundary';
  type: 'action';
  unsanitizedApiName: 'enforce-knowledge-boundary';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceKnowledgeBoundary: enforceKnowledgeBoundary = {
  apiName: 'enforceKnowledgeBoundary',
  type: 'action',
  unsanitizedApiName: 'enforce-knowledge-boundary',
  osdkMetadata: $osdkMetadata,
};
