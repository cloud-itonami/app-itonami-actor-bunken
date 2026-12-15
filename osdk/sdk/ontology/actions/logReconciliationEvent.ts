import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logReconciliationEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    matchCount: {
      displayName: 'MatchCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    occurredAt: {
      displayName: 'OccurredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    outcome: {
      displayName: 'Outcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceSystem: {
      displayName: 'SourceSystem';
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
   * Records a reconciliation attempt or outcome against an external source system.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly matchCount: ActionParam.PrimitiveType<'integer'>;

    readonly occurredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly outcome: ActionParam.PrimitiveType<'string'>;

    readonly sourceSystem: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a reconciliation attempt or outcome against an external source system.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logReconciliationEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logReconciliationEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a reconciliation attempt or outcome against an external source system.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} matchCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [occurredAt]
 * @param {ActionParam.PrimitiveType<"string">} outcome
 * @param {ActionParam.PrimitiveType<"string">} sourceSystem
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logReconciliationEvent extends ActionDefinition<logReconciliationEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logReconciliationEvent';
    description: 'Records a reconciliation attempt or outcome against an external source system.';
    displayName: 'Log Reconciliation Event';
    modifiedEntities: {
      ReconciliationEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: logReconciliationEvent.ParamsDefinition;
    rid: 'ri.action.log-reconciliation-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-reconciliation-event';

    signatures: logReconciliationEvent.Signatures;
  };
  apiName: 'logReconciliationEvent';
  type: 'action';
  unsanitizedApiName: 'log-reconciliation-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const logReconciliationEvent: logReconciliationEvent = {
  apiName: 'logReconciliationEvent',
  type: 'action',
  unsanitizedApiName: 'log-reconciliation-event',
  osdkMetadata: $osdkMetadata,
};
