import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the type of traffic shaping used to limit the number of requests to the ADS at one
 * time.
 */
export const TrafficShapingType = {
  RetrievalWindow: "RETRIEVAL_WINDOW",
  Tps: "TPS",
} as const;
export type TrafficShapingType = (typeof TrafficShapingType)[keyof typeof TrafficShapingType] | (string & {});

export const trafficShapingTypeSchema: EnumSchema<TrafficShapingType> =
  s.enumOf<TrafficShapingType>(TrafficShapingType);
