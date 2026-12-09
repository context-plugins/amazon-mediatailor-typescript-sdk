import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adBreakSchema, type AdBreak } from "./ad-break.js";
import { clipRangeSchema, type ClipRange } from "./clip-range.js";

export type AlternateMedia = {
  /** The name of the source location for alternateMedia. */
  sourceLocationName?: string;
  /** The name of the live source for alternateMedia. */
  liveSourceName?: string;
  /** The name of the VOD source for alternateMedia. */
  vodSourceName?: string;
  clipRange?: ClipRange;
  /** The date and time that the alternateMedia is scheduled to start, in epoch milliseconds. */
  scheduledStartTimeMillis?: number;
  /** Ad break configuration parameters defined in AlternateMedia. */
  adBreaks?: AdBreak[];
  /** The duration of the alternateMedia in milliseconds. */
  durationMillis?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alternateMediaSchema: Schema<AlternateMedia> = s.object<AlternateMedia>(
  {
    sourceLocationName: s.optional(s.string()),
    liveSourceName: s.optional(s.string()),
    vodSourceName: s.optional(s.string()),
    clipRange: s.optional(s.lazy(() => clipRangeSchema)),
    scheduledStartTimeMillis: s.optional(s.int()),
    adBreaks: s.optional(s.array(s.lazy(() => adBreakSchema))),
    durationMillis: s.optional(s.int()),
    _keysMap: {
      sourceLocationName: "SourceLocationName",
      liveSourceName: "LiveSourceName",
      vodSourceName: "VodSourceName",
      clipRange: "ClipRange",
      scheduledStartTimeMillis: "ScheduledStartTimeMillis",
      adBreaks: "AdBreaks",
      durationMillis: "DurationMillis",
    },
  },
  { additionalProperties: s.json() },
);
