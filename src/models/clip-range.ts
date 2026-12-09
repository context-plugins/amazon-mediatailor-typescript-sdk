import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClipRange = {
  /**
   * The end offset of the clip range, in milliseconds, starting from the beginning of the VOD
   * source associated with the program.
   */
  endOffsetMillis?: number;
  /**
   * The start offset of the clip range, in milliseconds. This offset truncates the start at the
   * number of milliseconds into the duration of the VOD source.
   */
  startOffsetMillis?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clipRangeSchema: Schema<ClipRange> = s.object<ClipRange>(
  {
    endOffsetMillis: s.optional(s.int()),
    startOffsetMillis: s.optional(s.int()),
    _keysMap: {
      endOffsetMillis: "EndOffsetMillis",
      startOffsetMillis: "StartOffsetMillis",
    },
  },
  { additionalProperties: s.json() },
);
