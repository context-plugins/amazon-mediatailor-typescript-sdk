import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { compressRequestSchema, type CompressRequest } from "./compress-request.js";
import { methodSchema, type Method } from "./method.js";

export type HttpRequest = {
  /**
   * The HTTP method to use when making requests to the ad decision server. Supported values are GET
   * and POST.
   */
  method?: Method;
  /**
   * The request body content to send with HTTP requests to the ad decision server. This value is
   * only eligible for POST requests.
   */
  body?: string;
  /**
   * Custom HTTP headers to include in requests to the ad decision server. Specify headers as
   * key-value pairs. This value is only eligible for POST requests.
   */
  headers?: Record<string, string>;
  /**
   * The compression method to apply to requests sent to the ad decision server. Supported values
   * are NONE and GZIP. This value is only eligible for POST requests.
   */
  compressRequest?: CompressRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpRequestSchema: Schema<HttpRequest> = s.object<HttpRequest>(
  {
    method: s.optional(s.lazy(() => methodSchema)),
    body: s.optional(s.string()),
    headers: s.optional(s.record(s.string(), s.string())),
    compressRequest: s.optional(s.lazy(() => compressRequestSchema)),
    _keysMap: {
      method: "Method",
      body: "Body",
      headers: "Headers",
      compressRequest: "CompressRequest",
    },
  },
  { additionalProperties: s.json() },
);
