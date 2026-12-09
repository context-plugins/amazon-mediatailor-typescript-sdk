import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrafficShapingTpsConfiguration = {
  /**
   * The maximum number of transactions per second (TPS) that your ad decision server (ADS) can
   * handle. MediaTailor uses this value along with concurrent users and headroom multiplier to
   * calculate optimal traffic distribution and prevent ADS overload.
   */
  peakTps?: number;
  /**
   * The expected peak number of concurrent viewers for your content. MediaTailor uses this value
   * along with peak TPS to determine how to distribute prefetch requests across the available
   * capacity without exceeding your ADS limits.
   */
  peakConcurrentUsers?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficShapingTpsConfigurationSchema: Schema<TrafficShapingTpsConfiguration> =
  s.object<TrafficShapingTpsConfiguration>(
    {
      peakTps: s.optional(s.int()),
      peakConcurrentUsers: s.optional(s.int()),
      _keysMap: {
        peakTps: "PeakTps",
        peakConcurrentUsers: "PeakConcurrentUsers",
      },
    },
    { additionalProperties: s.json() },
  );
