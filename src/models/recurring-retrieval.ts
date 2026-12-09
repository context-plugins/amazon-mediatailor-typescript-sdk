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

export type RecurringRetrieval = {
  /** The dynamic variables to use for substitution during prefetch requests to the ADS. */
  dynamicVariables?: Record<string, string>;
  /**
   * The number of seconds that MediaTailor waits after an ad avail before prefetching ads for the
   * next avail. If not set, the default is 0 (no delay).
   */
  delayAfterAvailEndSeconds?: number;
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

export const recurringRetrievalSchema: Schema<RecurringRetrieval> = s.object<RecurringRetrieval>(
  {
    dynamicVariables: s.optional(s.record(s.string(), s.string())),
    delayAfterAvailEndSeconds: s.optional(s.int()),
    trafficShapingType: s.optional(s.lazy(() => trafficShapingTypeSchema)),
    trafficShapingRetrievalWindow: s.optional(s.lazy(() => trafficShapingRetrievalWindowSchema)),
    trafficShapingTpsConfiguration: s.optional(s.lazy(() => trafficShapingTpsConfigurationSchema)),
    _keysMap: {
      dynamicVariables: "DynamicVariables",
      delayAfterAvailEndSeconds: "DelayAfterAvailEndSeconds",
      trafficShapingType: "TrafficShapingType",
      trafficShapingRetrievalWindow: "TrafficShapingRetrievalWindow",
      trafficShapingTpsConfiguration: "TrafficShapingTpsConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
