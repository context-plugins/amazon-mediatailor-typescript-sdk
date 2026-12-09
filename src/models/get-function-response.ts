import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  awsServiceRequestConfigurationSchema,
  type AwsServiceRequestConfiguration,
} from "./aws-service-request-configuration.js";
import {
  concurrentExecutorConfigurationSchema,
  type ConcurrentExecutorConfiguration,
} from "./concurrent-executor-configuration.js";
import {
  customOutputConfigurationSchema,
  type CustomOutputConfiguration,
} from "./custom-output-configuration.js";
import { functionTypeSchema, type FunctionType } from "./function-type.js";
import {
  httpRequestConfigurationSchema,
  type HttpRequestConfiguration,
} from "./http-request-configuration.js";
import {
  sequentialExecutorConfigurationSchema,
  type SequentialExecutorConfiguration,
} from "./sequential-executor-configuration.js";
import {
  vastRequestConfigurationSchema,
  type VastRequestConfiguration,
} from "./vast-request-configuration.js";

export type GetFunctionResponse = {
  /** The identifier of the function. */
  functionId: string;
  /** The type of the function. */
  functionType: FunctionType;
  /** A description of the function. */
  description?: string;
  httpRequestConfiguration?: HttpRequestConfiguration;
  awsServiceRequestConfiguration?: AwsServiceRequestConfiguration;
  customOutputConfiguration?: CustomOutputConfiguration;
  concurrentExecutorConfiguration?: ConcurrentExecutorConfiguration;
  sequentialExecutorConfiguration?: SequentialExecutorConfiguration;
  vastRequestConfiguration?: VastRequestConfiguration;
  /**
   * The tags assigned to the function. Tags are key-value pairs that you can associate with Amazon
   * resources to help with organization, access control, and cost tracking. For more information,
   * see Tagging AWS Elemental MediaTailor Resources.
   */
  tags?: Record<string, string>;
  /** The Amazon Resource Name (ARN) of the function. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFunctionResponseSchema: Schema<GetFunctionResponse> = s.object<GetFunctionResponse>(
  {
    functionId: s.string(),
    functionType: functionTypeSchema,
    description: s.optional(s.string()),
    httpRequestConfiguration: s.optional(s.lazy(() => httpRequestConfigurationSchema)),
    awsServiceRequestConfiguration: s.optional(s.lazy(() => awsServiceRequestConfigurationSchema)),
    customOutputConfiguration: s.optional(s.lazy(() => customOutputConfigurationSchema)),
    concurrentExecutorConfiguration: s.optional(s.lazy(() => concurrentExecutorConfigurationSchema)),
    sequentialExecutorConfiguration: s.optional(s.lazy(() => sequentialExecutorConfigurationSchema)),
    vastRequestConfiguration: s.optional(s.lazy(() => vastRequestConfigurationSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    arn: s.optional(s.string()),
    _keysMap: {
      functionId: "FunctionId",
      functionType: "FunctionType",
      description: "Description",
      httpRequestConfiguration: "HttpRequestConfiguration",
      awsServiceRequestConfiguration: "AwsServiceRequestConfiguration",
      customOutputConfiguration: "CustomOutputConfiguration",
      concurrentExecutorConfiguration: "ConcurrentExecutorConfiguration",
      sequentialExecutorConfiguration: "SequentialExecutorConfiguration",
      vastRequestConfiguration: "VastRequestConfiguration",
      tags: "Tags",
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
