import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The compression method to apply to requests sent to the ad decision server. Supported values are
 * NONE and GZIP. This value is only eligible for POST requests.
 */
export const CompressRequest = {
  None: "NONE",
  Gzip: "GZIP",
} as const;
export type CompressRequest = (typeof CompressRequest)[keyof typeof CompressRequest] | (string & {});

export const compressRequestSchema: EnumSchema<CompressRequest> = s.enumOf<CompressRequest>(CompressRequest);
