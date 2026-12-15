import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateAdvisorSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    analystId: {
      displayName: 'AnalystId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    requiresApproval: {
      displayName: 'RequiresApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionStage: {
      displayName: 'SessionStage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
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
  };

  /**
   * Opens a new cognitive advisory session for a security instrument, entering the intake stage of the langgraph pipeline.
   */
  export interface Params {
    readonly analystId: ActionParam.PrimitiveType<'string'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionStage: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new cognitive advisory session for a security instrument, entering the intake stage of the langgraph pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateAdvisorSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateAdvisorSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new cognitive advisory session for a security instrument, entering the intake stage of the langgraph pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} analystId
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresApproval]
 * @param {ActionParam.PrimitiveType<"string">} sessionStage
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateAdvisorSession extends ActionDefinition<initiateAdvisorSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateAdvisorSession';
    description: 'Opens a new cognitive advisory session for a security instrument, entering the intake stage of the langgraph pipeline.';
    displayName: 'Initiate Advisor Session';
    modifiedEntities: {
      AdvisorSession: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateAdvisorSession.ParamsDefinition;
    rid: 'ri.action.initiate-advisor-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-advisor-session';

    signatures: initiateAdvisorSession.Signatures;
  };
  apiName: 'initiateAdvisorSession';
  type: 'action';
  unsanitizedApiName: 'initiate-advisor-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateAdvisorSession: initiateAdvisorSession = {
  apiName: 'initiateAdvisorSession',
  type: 'action',
  unsanitizedApiName: 'initiate-advisor-session',
  osdkMetadata: $osdkMetadata,
};
