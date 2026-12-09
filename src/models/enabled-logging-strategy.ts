import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EnabledLoggingStrategy = {
  VendedLogs: "VENDED_LOGS",
  LegacyCloudwatch: "LEGACY_CLOUDWATCH",
} as const;
export type EnabledLoggingStrategy =
  | (typeof EnabledLoggingStrategy)[keyof typeof EnabledLoggingStrategy]
  | (string & {});

export const enabledLoggingStrategySchema: EnumSchema<EnabledLoggingStrategy> =
  s.enumOf<EnabledLoggingStrategy>(EnabledLoggingStrategy);
