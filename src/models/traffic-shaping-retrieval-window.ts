import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrafficShapingRetrievalWindow = {
  /** The amount of time, in seconds, that MediaTailor spreads prefetch requests to the ADS. */
  retrievalWindowDurationSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficShapingRetrievalWindowSchema: Schema<TrafficShapingRetrievalWindow> =
  s.object<TrafficShapingRetrievalWindow>(
    {
      retrievalWindowDurationSeconds: s.optional(s.int()),
      _keysMap: {
        retrievalWindowDurationSeconds: "RetrievalWindowDurationSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
