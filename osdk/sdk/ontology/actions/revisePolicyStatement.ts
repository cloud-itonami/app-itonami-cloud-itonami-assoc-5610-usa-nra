import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revisePolicyStatement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    changeSummary: {
      displayName: 'ChangeSummary';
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
    isSuperseded: {
      displayName: 'IsSuperseded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publishedDate: {
      displayName: 'PublishedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revisionNumber: {
      displayName: 'RevisionNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Creates a new revision of an existing rule statement, marking the prior revision as superseded.
   */
  export interface Params {
    readonly changeSummary: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuperseded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publishedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly rationale: ActionParam.PrimitiveType<'string'>;

    readonly revisionNumber: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new revision of an existing rule statement, marking the prior revision as superseded.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revisePolicyStatement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revisePolicyStatement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new revision of an existing rule statement, marking the prior revision as superseded.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} changeSummary
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuperseded]
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedDate]
 * @param {ActionParam.PrimitiveType<"string">} rationale
 * @param {ActionParam.PrimitiveType<"integer">} revisionNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revisePolicyStatement extends ActionDefinition<revisePolicyStatement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revisePolicyStatement';
    description: 'Creates a new revision of an existing rule statement, marking the prior revision as superseded.';
    displayName: 'Revise Policy Statement';
    modifiedEntities: {
      PolicyRevision: {
        created: true;
        modified: false;
      };
    };
    parameters: revisePolicyStatement.ParamsDefinition;
    rid: 'ri.action.revise-policy-statement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revise-policy-statement';

    signatures: revisePolicyStatement.Signatures;
  };
  apiName: 'revisePolicyStatement';
  type: 'action';
  unsanitizedApiName: 'revise-policy-statement';
  osdkMetadata: typeof $osdkMetadata;
}

export const revisePolicyStatement: revisePolicyStatement = {
  apiName: 'revisePolicyStatement',
  type: 'action',
  unsanitizedApiName: 'revise-policy-statement',
  osdkMetadata: $osdkMetadata,
};
