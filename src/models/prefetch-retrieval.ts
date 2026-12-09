import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trafficShapingRetrievalWindowSchema,
  type TrafficShapingRetrievalWindow,
} from "./traffic-shaping-retrieval-window.js";
import {
  trafficShapingTpsConfigurationSchema,
  type TrafficShapingTpsConfiguration,
} from "./traffic-shaping-tps-configuration.js";
import { trafficShapingTypeSchema, type TrafficShapingType } from "./traffic-shaping-type.js";

export type PrefetchRetrieval = {
  /**
   * The dynamic variables to use for substitution during prefetch requests to the ad decision
   * server (ADS). You initially configure dynamic variables for the ADS URL when you set up your
   * playback configuration. When you specify DynamicVariables for prefetch retrieval, MediaTailor
   * includes the dynamic variables in the request to the ADS.
   */
  dynamicVariables?: Record<string, string>;
  /**
   * The time when prefetch retrieval ends for the ad break. Prefetching will be attempted for
   * manifest requests that occur at or before this time.
   */
  endTime: Date;
  /**
   * The time when prefetch retrievals can start for this break. Ad prefetching will be attempted
   * for manifest requests that occur at or after this time. Defaults to the current time. If not
   * specified, the prefetch retrieval starts as soon as possible.
   */
  startTime?: Date;
  /**
   * Indicates the type of traffic shaping used to limit the number of requests to the ADS at one
   * time.
   */
  trafficShapingType?: TrafficShapingType;
  trafficShapingRetrievalWindow?: TrafficShapingRetrievalWindow;
  trafficShapingTpsConfiguration?: TrafficShapingTpsConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prefetchRetrievalSchema: Schema<PrefetchRetrieval> = s.object<PrefetchRetrieval>(
  {
    dynamicVariables: s.optional(s.record(s.string(), s.string())),
    endTime: s.dateTime(),
    startTime: s.optional(s.dateTime()),
    trafficShapingType: s.optional(s.lazy(() => trafficShapingTypeSchema)),
    trafficShapingRetrievalWindow: s.optional(s.lazy(() => trafficShapingRetrievalWindowSchema)),
    trafficShapingTpsConfiguration: s.optional(s.lazy(() => trafficShapingTpsConfigurationSchema)),
    _keysMap: {
      dynamicVariables: "DynamicVariables",
      endTime: "EndTime",
      startTime: "StartTime",
      trafficShapingType: "TrafficShapingType",
      trafficShapingRetrievalWindow: "TrafficShapingRetrievalWindow",
      trafficShapingTpsConfiguration: "TrafficShapingTpsConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
