import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availMatchingCriteriaSchema, type AvailMatchingCriteria } from "./avail-matching-criteria.js";

export type PrefetchConsumption = {
  /**
   * If you only want MediaTailor to insert prefetched ads into avails (ad breaks) that match
   * specific dynamic variables, such as scte.event_id, set the avail matching criteria.
   */
  availMatchingCriteria?: AvailMatchingCriteria[];
  /**
   * The time when MediaTailor no longer considers the prefetched ads for use in an ad break.
   * MediaTailor automatically deletes prefetch schedules no less than seven days after the end
   * time. If you'd like to manually delete the prefetch schedule, you can call
   * DeletePrefetchSchedule.
   */
  endTime: Date;
  /**
   * The time when prefetched ads are considered for use in an ad break. If you don't specify
   * StartTime, the prefetched ads are available after MediaTailor retrieves them from the ad
   * decision server.
   */
  startTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prefetchConsumptionSchema: Schema<PrefetchConsumption> = s.object<PrefetchConsumption>(
  {
    availMatchingCriteria: s.optional(s.array(s.lazy(() => availMatchingCriteriaSchema))),
    endTime: s.dateTime(),
    startTime: s.optional(s.dateTime()),
    _keysMap: {
      availMatchingCriteria: "AvailMatchingCriteria",
      endTime: "EndTime",
      startTime: "StartTime",
    },
  },
  { additionalProperties: s.json() },
);
