import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method for the request to the VAST endpoint. Valid values: GET and POST. Use POST to
 * send a bid request body, such as an OpenRTB payload.
 */
export const MethodTypeVastRequestConfiguration = {
  Get: "GET",
  Post: "POST",
} as const;
export type MethodTypeVastRequestConfiguration =
  | (typeof MethodTypeVastRequestConfiguration)[keyof typeof MethodTypeVastRequestConfiguration]
  | (string & {});

export const methodTypeVastRequestConfigurationSchema: EnumSchema<MethodTypeVastRequestConfiguration> =
  s.enumOf<MethodTypeVastRequestConfiguration>(MethodTypeVastRequestConfiguration);
