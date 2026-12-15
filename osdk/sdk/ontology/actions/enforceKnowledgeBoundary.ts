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
    boundaryName: {
      displayName: 'BoundaryName';
      multiplicity: false;
      nullable: false;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exclusions: {
      displayName: 'Exclusions';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scopeDescription: {
      displayName: 'ScopeDescription';
      multiplicity: false;
      nullable: false;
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
   * Toggles enforcement of a knowledge boundary to include or exclude governance domains.
   */
  export interface Params {
    readonly boundaryName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly exclusions: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scopeDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Toggles enforcement of a knowledge boundary to include or exclude governance domains.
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
 * Toggles enforcement of a knowledge boundary to include or exclude governance domains.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} boundaryName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} exclusions
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} scopeDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceKnowledgeBoundary extends ActionDefinition<enforceKnowledgeBoundary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceKnowledgeBoundary';
    description: 'Toggles enforcement of a knowledge boundary to include or exclude governance domains.';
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
