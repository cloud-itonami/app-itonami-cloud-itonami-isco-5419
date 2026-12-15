import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logPostCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anomalyFlag: {
      displayName: 'AnomalyFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    checkpointId: {
      displayName: 'CheckpointId';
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
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    logNotes: {
      displayName: 'LogNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sensorReading: {
      displayName: 'SensorReading';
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
   * Records a checkpoint verification event from the patrol-support robot, including sensor data and anomaly detection.
   */
  export interface Params {
    readonly anomalyFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly checkpointId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loggedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly logNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly sensorReading: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a checkpoint verification event from the patrol-support robot, including sensor data and anomaly detection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logPostCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logPostCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a checkpoint verification event from the patrol-support robot, including sensor data and anomaly detection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [anomalyFlag]
 * @param {ActionParam.PrimitiveType<"string">} checkpointId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} loggedAt
 * @param {ActionParam.PrimitiveType<"string">} [logNotes]
 * @param {ActionParam.PrimitiveType<"double">} sensorReading
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logPostCheck extends ActionDefinition<logPostCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logPostCheck';
    description: 'Records a checkpoint verification event from the patrol-support robot, including sensor data and anomaly detection.';
    displayName: 'Log Post-Check';
    modifiedEntities: {
      PostCheckLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logPostCheck.ParamsDefinition;
    rid: 'ri.action.log-post-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-post-check';

    signatures: logPostCheck.Signatures;
  };
  apiName: 'logPostCheck';
  type: 'action';
  unsanitizedApiName: 'log-post-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const logPostCheck: logPostCheck = {
  apiName: 'logPostCheck',
  type: 'action',
  unsanitizedApiName: 'log-post-check',
  osdkMetadata: $osdkMetadata,
};
