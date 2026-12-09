import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpRequestCacheConfigurationSchema,
  type HttpRequestCacheConfiguration,
} from "./http-request-cache-configuration.js";
import {
  methodTypeVastRequestConfigurationSchema,
  type MethodTypeVastRequestConfiguration,
} from "./method-type-vast-request-configuration.js";

export type VastRequestConfiguration = {
  /**
   * The expression language used to evaluate expressions in the function configuration. Set this to
   * JSONata.
   *
   * @default "JSONATA"
   */
  runtime?: "JSONATA";
  /**
   * A map of output bindings. Each key is a namespaced output path (such as temp.wrappedAds), and
   * each value is an expression that MediaTailor evaluates at runtime. Output expressions in a
   * VAST_REQUEST function can reference the response object, which exposes response.parsedAds — the
   * ads parsed from the VAST response after schema validation and wrapper resolution — and
   * response.statusCode. For more information about expression syntax, see JSONata expression
   * reference in the MediaTailor User Guide.
   */
  output?: Record<string, string>;
  /**
   * The HTTP method for the request to the VAST endpoint. Valid values: GET and POST. Use POST to
   * send a bid request body, such as an OpenRTB payload.
   */
  methodType: MethodTypeVastRequestConfiguration;
  /**
   * The maximum time, in milliseconds, that MediaTailor waits for a response from the VAST
   * endpoint. The timeout covers the entire response, including any wrapper redirects that
   * MediaTailor follows. If the call exceeds this timeout, MediaTailor proceeds with an empty ad
   * list and continues output expression evaluation. Valid values: 100 to 2000.
   */
  requestTimeoutMilliseconds: number;
  /**
   * An expression that evaluates to the VAST endpoint URL. Use {%...%} delimiters for dynamic
   * expressions. A literal value must be an https:// URL. The expression can be up to 25,000
   * characters, and the URL after evaluation can be up to 2,048 characters.
   */
  url: string;
  /**
   * An expression that evaluates to the request body, for example to send an OpenRTB bid request.
   * The expression can be up to 100,000 characters, and the body after evaluation can be up to 64
   * KB.
   */
  body?: string;
  /**
   * A map of HTTP header names to expression values. MediaTailor evaluates each header value
   * expression at runtime and includes the result in the outbound request. Headers beginning with
   * X-Amz- are reserved by the service, and method override headers are not allowed.
   */
  headers?: Record<string, string>;
  cache?: HttpRequestCacheConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vastRequestConfigurationSchema: Schema<VastRequestConfiguration> =
  s.object<VastRequestConfiguration>(
    {
      runtime: s.defaulted(s.literal("JSONATA"), "JSONATA"),
      output: s.optional(s.record(s.string(), s.string())),
      methodType: methodTypeVastRequestConfigurationSchema,
      requestTimeoutMilliseconds: s.int(),
      url: s.string(),
      body: s.optional(s.string()),
      headers: s.optional(s.record(s.string(), s.string())),
      cache: s.optional(s.lazy(() => httpRequestCacheConfigurationSchema)),
      _keysMap: {
        runtime: "Runtime",
        output: "Output",
        methodType: "MethodType",
        requestTimeoutMilliseconds: "RequestTimeoutMilliseconds",
        url: "Url",
        body: "Body",
        headers: "Headers",
        cache: "Cache",
      },
    },
    { additionalProperties: s.json() },
  );
