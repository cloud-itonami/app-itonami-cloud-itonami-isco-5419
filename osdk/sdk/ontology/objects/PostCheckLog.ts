import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PatrolAssignment } from './PatrolAssignment.js';
import type { IncidentReport } from './IncidentReport.js';
import type { RobotUnit } from './RobotUnit.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PostCheckLog {
  export type PropertyKeys =
    | 'anomalyFlag'
    | 'checkpointId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'loggedAt'
    | 'logNotes'
    | 'sensorReading'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly incidentReports: $SingleLinkAccessor<IncidentReport>;
    readonly parentAssignment: PatrolAssignment.ObjectSet;
    readonly postCheckLogs: $SingleLinkAccessor<RobotUnit>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnomalyFlag'
     */
    readonly anomalyFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckpointId'
     */
    readonly checkpointId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoggedAt'
     */
    readonly loggedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogNotes'
     */
    readonly logNotes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SensorReading'
     */
    readonly sensorReading: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PostCheckLog, PostCheckLog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PostCheckLog.Props = keyof PostCheckLog.Props,
  > = $Osdk.Instance<PostCheckLog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PostCheckLog.Props = keyof PostCheckLog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PostCheckLog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PostCheckLog';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PostCheckLog.ObjectSet;
    props: PostCheckLog.Props;
    linksType: PostCheckLog.Links;
    strictProps: PostCheckLog.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PostCheckLog';
    description: 'A physical post-check record logged by the patrol-support robot during a patrol, capturing checkpoint verification status and sensor readings.';
    displayName: 'Post-Check Log';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      incidentReports: $ObjectMetadata.Link<IncidentReport, false>;
      parentAssignment: $ObjectMetadata.Link<PatrolAssignment, true>;
      postCheckLogs: $ObjectMetadata.Link<RobotUnit, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnomalyFlag'
       */
      anomalyFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckpointId'
       */
      checkpointId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoggedAt'
       */
      loggedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogNotes'
       */
      logNotes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SensorReading'
       */
      sensorReading: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PostCheckLog';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PostCheckLog = {
  type: 'object',
  apiName: 'PostCheckLog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PostCheckLog',
  },
} satisfies PostCheckLog & { internalDoNotUseMetadata: { rid: string } } as PostCheckLog;
