import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviseSystemModel {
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
    feedbackLoopCount: {
      displayName: 'FeedbackLoopCount';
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
    isDynamic: {
      displayName: 'IsDynamic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRevised: {
      displayName: 'LastRevised';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    modelDescription: {
      displayName: 'ModelDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modelName: {
      displayName: 'ModelName';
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
   * Increments the feedback loop count, toggles dynamic mode, and stamps the last-revised timestamp for the system model.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedbackLoopCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDynamic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRevised?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly modelDescription: ActionParam.PrimitiveType<'string'>;

    readonly modelName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Increments the feedback loop count, toggles dynamic mode, and stamps the last-revised timestamp for the system model.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviseSystemModel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviseSystemModel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Increments the feedback loop count, toggles dynamic mode, and stamps the last-revised timestamp for the system model.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} feedbackLoopCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDynamic]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRevised]
 * @param {ActionParam.PrimitiveType<"string">} modelDescription
 * @param {ActionParam.PrimitiveType<"string">} modelName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviseSystemModel extends ActionDefinition<reviseSystemModel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviseSystemModel';
    description: 'Increments the feedback loop count, toggles dynamic mode, and stamps the last-revised timestamp for the system model.';
    displayName: 'Revise System Model';
    modifiedEntities: {
      SystemModel: {
        created: true;
        modified: false;
      };
    };
    parameters: reviseSystemModel.ParamsDefinition;
    rid: 'ri.action.revise-system-model';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revise-system-model';

    signatures: reviseSystemModel.Signatures;
  };
  apiName: 'reviseSystemModel';
  type: 'action';
  unsanitizedApiName: 'revise-system-model';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviseSystemModel: reviseSystemModel = {
  apiName: 'reviseSystemModel',
  type: 'action',
  unsanitizedApiName: 'revise-system-model',
  osdkMetadata: $osdkMetadata,
};
