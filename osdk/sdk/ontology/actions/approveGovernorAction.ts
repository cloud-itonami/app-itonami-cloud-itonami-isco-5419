import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveFrom: {
      displayName: 'EffectiveFrom';
      multiplicity: false;
      nullable: true;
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
    policyCategory: {
      displayName: 'PolicyCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresHumanSignoff: {
      displayName: 'RequiresHumanSignoff';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    riskLevel: {
      displayName: 'RiskLevel';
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
   * Human sign-off for a high-risk or safety-critical action gated by the Protective Services Governor.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyCategory: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanSignoff: ActionParam.PrimitiveType<'boolean'>;

    readonly riskLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Human sign-off for a high-risk or safety-critical action gated by the Protective Services Governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Human sign-off for a high-risk or safety-critical action gated by the Protective Services Governor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveFrom]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} policyCategory
 * @param {ActionParam.PrimitiveType<"boolean">} requiresHumanSignoff
 * @param {ActionParam.PrimitiveType<"string">} riskLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernorAction extends ActionDefinition<approveGovernorAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorAction';
    description: 'Human sign-off for a high-risk or safety-critical action gated by the Protective Services Governor.';
    displayName: 'Approve Governor Action';
    modifiedEntities: {
      ProtectiveGovernorPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorAction.ParamsDefinition;
    rid: 'ri.action.approve-governor-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-action';

    signatures: approveGovernorAction.Signatures;
  };
  apiName: 'approveGovernorAction';
  type: 'action';
  unsanitizedApiName: 'approve-governor-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorAction: approveGovernorAction = {
  apiName: 'approveGovernorAction',
  type: 'action',
  unsanitizedApiName: 'approve-governor-action',
  osdkMetadata: $osdkMetadata,
};
