import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method to use when making requests to the ad decision server. Supported values are GET
 * and POST.
 */
export const Method = {
  Get: "GET",
  Post: "POST",
} as const;
export type Method = (typeof Method)[keyof typeof Method] | (string & {});

export const methodSchema: EnumSchema<Method> = s.enumOf<Method>(Method);
