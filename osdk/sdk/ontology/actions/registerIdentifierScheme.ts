import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerIdentifierScheme {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    schemeCode: {
      displayName: 'SchemeCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    schemeName: {
      displayName: 'SchemeName';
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
   * Registers a new identifier scheme for use in bibliographic reconciliation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly schemeCode: ActionParam.PrimitiveType<'string'>;

    readonly schemeName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new identifier scheme for use in bibliographic reconciliation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerIdentifierScheme.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerIdentifierScheme.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new identifier scheme for use in bibliographic reconciliation.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} issuingAuthority
 * @param {ActionParam.PrimitiveType<"string">} schemeCode
 * @param {ActionParam.PrimitiveType<"string">} schemeName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerIdentifierScheme extends ActionDefinition<registerIdentifierScheme.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerIdentifierScheme';
    description: 'Registers a new identifier scheme for use in bibliographic reconciliation.';
    displayName: 'Register Identifier Scheme';
    modifiedEntities: {
      IdentifierScheme: {
        created: true;
        modified: false;
      };
    };
    parameters: registerIdentifierScheme.ParamsDefinition;
    rid: 'ri.action.register-identifier-scheme';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-identifier-scheme';

    signatures: registerIdentifierScheme.Signatures;
  };
  apiName: 'registerIdentifierScheme';
  type: 'action';
  unsanitizedApiName: 'register-identifier-scheme';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerIdentifierScheme: registerIdentifierScheme = {
  apiName: 'registerIdentifierScheme',
  type: 'action',
  unsanitizedApiName: 'register-identifier-scheme',
  osdkMetadata: $osdkMetadata,
};
