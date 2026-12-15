import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateProcurementPhase {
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
    endDate: {
      displayName: 'EndDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isCurrent: {
      displayName: 'IsCurrent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sequenceOrder: {
      displayName: 'SequenceOrder';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    startDate: {
      displayName: 'StartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tenderId: {
      displayName: 'TenderId';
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
   * Advance or close a procurement phase within a tender lifecycle.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseId: ActionParam.PrimitiveType<'string'>;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly sequenceOrder?: ActionParam.PrimitiveType<'integer'> | null;

    readonly startDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly tenderId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advance or close a procurement phase within a tender lifecycle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateProcurementPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateProcurementPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advance or close a procurement phase within a tender lifecycle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endDate
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCurrent]
 * @param {ActionParam.PrimitiveType<"string">} phaseId
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"integer">} [sequenceOrder]
 * @param {ActionParam.PrimitiveType<"timestamp">} startDate
 * @param {ActionParam.PrimitiveType<"string">} [tenderId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateProcurementPhase extends ActionDefinition<updateProcurementPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateProcurementPhase';
    description: 'Advance or close a procurement phase within a tender lifecycle.';
    displayName: 'Update Procurement Phase';
    modifiedEntities: {
      ProcurementPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: updateProcurementPhase.ParamsDefinition;
    rid: 'ri.action.update-procurement-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-procurement-phase';

    signatures: updateProcurementPhase.Signatures;
  };
  apiName: 'updateProcurementPhase';
  type: 'action';
  unsanitizedApiName: 'update-procurement-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateProcurementPhase: updateProcurementPhase = {
  apiName: 'updateProcurementPhase',
  type: 'action',
  unsanitizedApiName: 'update-procurement-phase',
  osdkMetadata: $osdkMetadata,
};
