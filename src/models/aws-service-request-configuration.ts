import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpRequestCacheConfigurationSchema,
  type HttpRequestCacheConfiguration,
} from "./http-request-cache-configuration.js";
import { methodTypeSchema, type MethodType } from "./method-type.js";

export type AwsServiceRequestConfiguration = {
  /**
   * The expression language used to evaluate expressions in the function configuration. The only
   * supported value is JSONata.
   *
   * @default "JSONATA"
   */
  runtime?: "JSONATA";
  /**
   * A map of output bindings. Each key is a namespaced output path, such as
   * player_params.device_type. Each value is an expression that MediaTailor evaluates at runtime
   * and can reference the response object from the target service. For more information, see
   * JSONata expression reference in the MediaTailor User Guide.
   */
  output?: Record<string, string>;
  /**
   * Specifies how the function sends the request to the target service. The value must match what
   * the target service operation requires. Valid values: GET – Retrieves data from the target
   * service. POST – Submits a request body to the target service.
   */
  methodType: MethodType;
  /**
   * The maximum time, in milliseconds, that MediaTailor waits for a response from the AWS service.
   * If the call exceeds this timeout, MediaTailor sets the response status code to null and
   * proceeds with output expression evaluation. Valid values: 100 to 2000.
   */
  requestTimeoutMilliseconds: number;
  /**
   * An expression that evaluates to the endpoint URL for the target AWS service API operation. Use
   * {%...%} delimiters for dynamic expressions. The URL must correspond to a valid endpoint for the
   * service specified in TargetService. The maximum length after evaluation is 2,048 characters.
   */
  url: string;
  /**
   * An expression that evaluates to the request body for the AWS service API call. The body must
   * conform to the input format that the target service operation expects. Applies only when the
   * target operation accepts a request body. The maximum size after evaluation is 64 KB.
   */
  body?: string;
  /**
   * A map of HTTP header names to expression values. MediaTailor evaluates each header value
   * expression at runtime and includes the result in the outbound request to the AWS service. Use
   * this to pass any headers required by the target service operation. You can include a maximum of
   * 50 headers.
   */
  headers?: Record<string, string>;
  cache?: HttpRequestCacheConfiguration;
  /** The AWS service to call. Valid value: elemental-inference (AWS Elemental Inference). */
  targetService: string;
  /**
   * The AWS Region for the target service. Specify a static Region code (for example, us-east-1) or
   * a JSONata expression that resolves to a Region code at runtime (for example,
   * {%inference.region%}).
   */
  targetRegion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsServiceRequestConfigurationSchema: Schema<AwsServiceRequestConfiguration> =
  s.object<AwsServiceRequestConfiguration>(
    {
      runtime: s.defaulted(s.literal("JSONATA"), "JSONATA"),
      output: s.optional(s.record(s.string(), s.string())),
      methodType: methodTypeSchema,
      requestTimeoutMilliseconds: s.int(),
      url: s.string(),
      body: s.optional(s.string()),
      headers: s.optional(s.record(s.string(), s.string())),
      cache: s.optional(s.lazy(() => httpRequestCacheConfigurationSchema)),
      targetService: s.string(),
      targetRegion: s.string(),
      _keysMap: {
        runtime: "Runtime",
        output: "Output",
        methodType: "MethodType",
        requestTimeoutMilliseconds: "RequestTimeoutMilliseconds",
        url: "Url",
        body: "Body",
        headers: "Headers",
        cache: "Cache",
        targetService: "TargetService",
        targetRegion: "TargetRegion",
      },
    },
    { additionalProperties: s.json() },
  );
