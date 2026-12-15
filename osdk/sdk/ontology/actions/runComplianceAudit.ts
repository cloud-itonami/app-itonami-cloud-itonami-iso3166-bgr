import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runComplianceAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditDate: {
      displayName: 'AuditDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    auditId: {
      displayName: 'AuditId';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findingsCount: {
      displayName: 'FindingsCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorVersion: {
      displayName: 'GovernorVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isPassing: {
      displayName: 'IsPassing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    overallScore: {
      displayName: 'OverallScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Trigger the Market-Entry Compliance Governor to evaluate an operator against applicable rules.
   */
  export interface Params {
    readonly auditDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly auditId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly isPassing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly overallScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger the Market-Entry Compliance Governor to evaluate an operator against applicable rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runComplianceAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runComplianceAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger the Market-Entry Compliance Governor to evaluate an operator against applicable rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} auditDate
 * @param {ActionParam.PrimitiveType<"string">} auditId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} findingsCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorVersion]
 * @param {ActionParam.PrimitiveType<"boolean">} [isPassing]
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"double">} overallScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runComplianceAudit extends ActionDefinition<runComplianceAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runComplianceAudit';
    description: 'Trigger the Market-Entry Compliance Governor to evaluate an operator against applicable rules.';
    displayName: 'Run Compliance Audit';
    modifiedEntities: {
      ComplianceAudit: {
        created: true;
        modified: false;
      };
    };
    parameters: runComplianceAudit.ParamsDefinition;
    rid: 'ri.action.run-compliance-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-compliance-audit';

    signatures: runComplianceAudit.Signatures;
  };
  apiName: 'runComplianceAudit';
  type: 'action';
  unsanitizedApiName: 'run-compliance-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const runComplianceAudit: runComplianceAudit = {
  apiName: 'runComplianceAudit',
  type: 'action',
  unsanitizedApiName: 'run-compliance-audit',
  osdkMetadata: $osdkMetadata,
};
