import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerOperatorEntity {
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
    incorporationDate: {
      displayName: 'IncorporationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastAuditDate: {
      displayName: 'LastAuditDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationNumber: {
      displayName: 'RegistrationNumber';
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
   * Create or update a market-entry operator entity with its legal and registration details.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incorporationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly lastAuditDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly registrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a market-entry operator entity with its legal and registration details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerOperatorEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerOperatorEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a market-entry operator entity with its legal and registration details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [incorporationDate]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditDate]
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"string">} registrationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerOperatorEntity extends ActionDefinition<registerOperatorEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerOperatorEntity';
    description: 'Create or update a market-entry operator entity with its legal and registration details.';
    displayName: 'Register Operator Entity';
    modifiedEntities: {
      OperatorEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: registerOperatorEntity.ParamsDefinition;
    rid: 'ri.action.register-operator-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-operator-entity';

    signatures: registerOperatorEntity.Signatures;
  };
  apiName: 'registerOperatorEntity';
  type: 'action';
  unsanitizedApiName: 'register-operator-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerOperatorEntity: registerOperatorEntity = {
  apiName: 'registerOperatorEntity',
  type: 'action',
  unsanitizedApiName: 'register-operator-entity',
  osdkMetadata: $osdkMetadata,
};
