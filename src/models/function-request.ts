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
import {
  functionTypeFunctionRequestSchema,
  type FunctionTypeFunctionRequest,
} from "./function-type-function-request.js";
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

export type FunctionRequest = {
  /**
   * The type of the function, which determines what the function can do at runtime. Valid values:
   * CUSTOM_OUTPUT – Evaluates expressions and produces output bindings with no external calls.
   * HTTP_REQUEST – Makes an HTTP call to an external service and evaluates output expressions that
   * can reference the response. AWS_SERVICE_REQUEST – Makes an authenticated request to a supported
   * AWS service API and evaluates output expressions that can reference the response. VAST_REQUEST
   * – Calls a VAST endpoint, parses the response as VAST, and makes the parsed ads available to
   * output expressions. SEQUENTIAL_EXECUT
   */
  functionType: FunctionTypeFunctionRequest;
  /** A description of the function. */
  description?: string;
  httpRequestConfiguration?: HttpRequestConfiguration;
  awsServiceRequestConfiguration?: AwsServiceRequestConfiguration;
  customOutputConfiguration?: CustomOutputConfiguration;
  concurrentExecutorConfiguration?: ConcurrentExecutorConfiguration;
  sequentialExecutorConfiguration?: SequentialExecutorConfiguration;
  vastRequestConfiguration?: VastRequestConfiguration;
  /**
   * The tags to assign to the function. Tags are key-value pairs that you can associate with Amazon
   * resources to help with organization, access control, and cost tracking. For more information,
   * see Tagging AWS Elemental MediaTailor Resources.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const functionRequestSchema: Schema<FunctionRequest> = s.object<FunctionRequest>(
  {
    functionType: functionTypeFunctionRequestSchema,
    description: s.optional(s.string()),
    httpRequestConfiguration: s.optional(s.lazy(() => httpRequestConfigurationSchema)),
    awsServiceRequestConfiguration: s.optional(s.lazy(() => awsServiceRequestConfigurationSchema)),
    customOutputConfiguration: s.optional(s.lazy(() => customOutputConfigurationSchema)),
    concurrentExecutorConfiguration: s.optional(s.lazy(() => concurrentExecutorConfigurationSchema)),
    sequentialExecutorConfiguration: s.optional(s.lazy(() => sequentialExecutorConfigurationSchema)),
    vastRequestConfiguration: s.optional(s.lazy(() => vastRequestConfigurationSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      functionType: "FunctionType",
      description: "Description",
      httpRequestConfiguration: "HttpRequestConfiguration",
      awsServiceRequestConfiguration: "AwsServiceRequestConfiguration",
      customOutputConfiguration: "CustomOutputConfiguration",
      concurrentExecutorConfiguration: "ConcurrentExecutorConfiguration",
      sequentialExecutorConfiguration: "SequentialExecutorConfiguration",
      vastRequestConfiguration: "VastRequestConfiguration",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
