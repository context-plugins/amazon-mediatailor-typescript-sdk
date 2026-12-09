import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method for the request. Valid values: GET and POST. */
export const MethodTypeHttpRequestConfiguration = {
  Get: "GET",
  Post: "POST",
} as const;
export type MethodTypeHttpRequestConfiguration =
  | (typeof MethodTypeHttpRequestConfiguration)[keyof typeof MethodTypeHttpRequestConfiguration]
  | (string & {});

export const methodTypeHttpRequestConfigurationSchema: EnumSchema<MethodTypeHttpRequestConfiguration> =
  s.enumOf<MethodTypeHttpRequestConfiguration>(MethodTypeHttpRequestConfiguration);
