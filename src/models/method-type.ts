import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how the function sends the request to the target service. The value must match what the
 * target service operation requires. Valid values: GET – Retrieves data from the target service.
 * POST – Submits a request body to the target service.
 */
export const MethodType = {
  Get: "GET",
  Post: "POST",
} as const;
export type MethodType = (typeof MethodType)[keyof typeof MethodType] | (string & {});

export const methodTypeSchema: EnumSchema<MethodType> = s.enumOf<MethodType>(MethodType);
