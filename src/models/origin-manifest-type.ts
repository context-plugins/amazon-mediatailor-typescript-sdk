import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The setting that controls whether MediaTailor handles manifests from the origin server as
 * multi-period manifests or single-period manifests. If your origin server produces single-period
 * manifests, set this to SINGLE_PERIOD. The default setting is MULTI_PERIOD. For multi-period
 * manifests, omit this setting or set it to MULTI_PERIOD.
 */
export const OriginManifestType = {
  SinglePeriod: "SINGLE_PERIOD",
  MultiPeriod: "MULTI_PERIOD",
} as const;
export type OriginManifestType = (typeof OriginManifestType)[keyof typeof OriginManifestType] | (string & {});

export const originManifestTypeSchema: EnumSchema<OriginManifestType> =
  s.enumOf<OriginManifestType>(OriginManifestType);
