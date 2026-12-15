import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCitationStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    citationStatus: {
      displayName: 'CitationStatus';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    receiptDate: {
      displayName: 'ReceiptDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
    verificationAttemptCount: {
      displayName: 'VerificationAttemptCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Re-runs automated citation verification against the source URL and updates the verification status, attempt count, and isVerified flag.
   */
  export interface Params {
    readonly citationStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly receiptDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationAttemptCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-runs automated citation verification against the source URL and updates the verification status, attempt count, and isVerified flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCitationStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCitationStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-runs automated citation verification against the source URL and updates the verification status, attempt count, and isVerified flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} citationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} receiptDate
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [verificationAttemptCount]
 */
export interface verifyCitationStatus extends ActionDefinition<verifyCitationStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCitationStatus';
    description: 'Re-runs automated citation verification against the source URL and updates the verification status, attempt count, and isVerified flag.';
    displayName: 'Verify Citation Status';
    modifiedEntities: {
      CitationReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCitationStatus.ParamsDefinition;
    rid: 'ri.action.verify-citation-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-citation-status';

    signatures: verifyCitationStatus.Signatures;
  };
  apiName: 'verifyCitationStatus';
  type: 'action';
  unsanitizedApiName: 'verify-citation-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCitationStatus: verifyCitationStatus = {
  apiName: 'verifyCitationStatus',
  type: 'action',
  unsanitizedApiName: 'verify-citation-status',
  osdkMetadata: $osdkMetadata,
};
