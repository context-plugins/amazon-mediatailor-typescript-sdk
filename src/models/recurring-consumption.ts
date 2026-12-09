import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availMatchingCriteriaSchema, type AvailMatchingCriteria } from "./avail-matching-criteria.js";

export type RecurringConsumption = {
  /** The number of seconds that an ad is available for insertion after it was prefetched. */
  retrievedAdExpirationSeconds?: number;
  /**
   * The configuration for the dynamic variables that determine which ad breaks that MediaTailor
   * inserts prefetched ads in.
   */
  availMatchingCriteria?: AvailMatchingCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recurringConsumptionSchema: Schema<RecurringConsumption> = s.object<RecurringConsumption>(
  {
    retrievedAdExpirationSeconds: s.optional(s.int()),
    availMatchingCriteria: s.optional(s.array(s.lazy(() => availMatchingCriteriaSchema))),
    _keysMap: {
      retrievedAdExpirationSeconds: "RetrievedAdExpirationSeconds",
      availMatchingCriteria: "AvailMatchingCriteria",
    },
  },
  { additionalProperties: s.json() },
);
