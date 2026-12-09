import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScheduleAdBreak = {
  /** The approximate duration of the ad break, in seconds. */
  approximateDurationSeconds?: number;
  /** The approximate time that the ad will start playing. */
  approximateStartTime?: Date;
  /** The name of the source location containing the VOD source used for the ad break. */
  sourceLocationName?: string;
  /** The name of the VOD source used for the ad break. */
  vodSourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleAdBreakSchema: Schema<ScheduleAdBreak> = s.object<ScheduleAdBreak>(
  {
    approximateDurationSeconds: s.optional(s.int()),
    approximateStartTime: s.optional(s.dateTime()),
    sourceLocationName: s.optional(s.string()),
    vodSourceName: s.optional(s.string()),
    _keysMap: {
      approximateDurationSeconds: "ApproximateDurationSeconds",
      approximateStartTime: "ApproximateStartTime",
      sourceLocationName: "SourceLocationName",
      vodSourceName: "VodSourceName",
    },
  },
  { additionalProperties: s.json() },
);
