import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteMilestone {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completionRatio: {
      displayName: 'CompletionRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    milestoneName: {
      displayName: 'MilestoneName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetDate: {
      displayName: 'TargetDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    waveNumber: {
      displayName: 'WaveNumber';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Marks a milestone as completed and advances the completion ratio to 1.0, updating the target date tracking.
   */
  export interface Params {
    readonly completionRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted: ActionParam.PrimitiveType<'boolean'>;

    readonly milestoneName: ActionParam.PrimitiveType<'string'>;

    readonly targetDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waveNumber?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a milestone as completed and advances the completion ratio to 1.0, updating the target date tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteMilestone.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteMilestone.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a milestone as completed and advances the completion ratio to 1.0, updating the target date tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [completionRatio]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCompleted
 * @param {ActionParam.PrimitiveType<"string">} milestoneName
 * @param {ActionParam.PrimitiveType<"timestamp">} targetDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [waveNumber]
 */
export interface promoteMilestone extends ActionDefinition<promoteMilestone.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteMilestone';
    description: 'Marks a milestone as completed and advances the completion ratio to 1.0, updating the target date tracking.';
    displayName: 'Promote Milestone';
    modifiedEntities: {
      MilestoneRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteMilestone.ParamsDefinition;
    rid: 'ri.action.promote-milestone';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-milestone';

    signatures: promoteMilestone.Signatures;
  };
  apiName: 'promoteMilestone';
  type: 'action';
  unsanitizedApiName: 'promote-milestone';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteMilestone: promoteMilestone = {
  apiName: 'promoteMilestone',
  type: 'action',
  unsanitizedApiName: 'promote-milestone',
  osdkMetadata: $osdkMetadata,
};
