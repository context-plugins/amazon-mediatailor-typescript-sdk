import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdBreakOpportunity = {
  /**
   * The offset in milliseconds from the start of the VOD source at which an ad marker was detected.
   */
  offsetMillis: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adBreakOpportunitySchema: Schema<AdBreakOpportunity> = s.object<AdBreakOpportunity>(
  {
    offsetMillis: s.int(),
    _keysMap: {
      offsetMillis: "OffsetMillis",
    },
  },
  { additionalProperties: s.json() },
);
