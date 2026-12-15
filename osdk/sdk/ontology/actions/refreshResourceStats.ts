import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshResourceStats {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualVolume: {
      displayName: 'AnnualVolume';
      multiplicity: false;
      nullable: false;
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
    isDepleting: {
      displayName: 'IsDepleting';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    resourceCategory: {
      displayName: 'ResourceCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resourceName: {
      displayName: 'ResourceName';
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
   * Triggers a data pipeline refresh to update annual volume, depletion status, and last-updated timestamp for the resource record.
   */
  export interface Params {
    readonly annualVolume: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDepleting?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly resourceCategory: ActionParam.PrimitiveType<'string'>;

    readonly resourceName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a data pipeline refresh to update annual volume, depletion status, and last-updated timestamp for the resource record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshResourceStats.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshResourceStats.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a data pipeline refresh to update annual volume, depletion status, and last-updated timestamp for the resource record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} annualVolume
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDepleting]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} resourceCategory
 * @param {ActionParam.PrimitiveType<"string">} resourceName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshResourceStats extends ActionDefinition<refreshResourceStats.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshResourceStats';
    description: 'Triggers a data pipeline refresh to update annual volume, depletion status, and last-updated timestamp for the resource record.';
    displayName: 'Refresh Resource Statistics';
    modifiedEntities: {
      ResourceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshResourceStats.ParamsDefinition;
    rid: 'ri.action.refresh-resource-stats';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-resource-stats';

    signatures: refreshResourceStats.Signatures;
  };
  apiName: 'refreshResourceStats';
  type: 'action';
  unsanitizedApiName: 'refresh-resource-stats';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshResourceStats: refreshResourceStats = {
  apiName: 'refreshResourceStats',
  type: 'action',
  unsanitizedApiName: 'refresh-resource-stats',
  osdkMetadata: $osdkMetadata,
};
