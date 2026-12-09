import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeShiftConfiguration = {
  /**
   * The maximum time delay for time-shifted viewing. The minimum allowed maximum time delay is 0
   * seconds, and the maximum allowed maximum time delay is 21600 seconds (6 hours).
   */
  maxTimeDelaySeconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeShiftConfigurationSchema: Schema<TimeShiftConfiguration> = s.object<TimeShiftConfiguration>(
  {
    maxTimeDelaySeconds: s.int(),
    _keysMap: {
      maxTimeDelaySeconds: "MaxTimeDelaySeconds",
    },
  },
  { additionalProperties: s.json() },
);
