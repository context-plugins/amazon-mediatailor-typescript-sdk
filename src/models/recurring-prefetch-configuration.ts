import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recurringConsumptionSchema, type RecurringConsumption } from "./recurring-consumption.js";
import { recurringRetrievalSchema, type RecurringRetrieval } from "./recurring-retrieval.js";

export type RecurringPrefetchConfiguration = {
  /** The start time for the window that MediaTailor prefetches and inserts ads in a live event. */
  startTime?: Date;
  /** The end time for the window that MediaTailor prefetches and inserts ads in a live event. */
  endTime: Date;
  recurringConsumption: RecurringConsumption;
  recurringRetrieval: RecurringRetrieval;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recurringPrefetchConfigurationSchema: Schema<RecurringPrefetchConfiguration> =
  s.object<RecurringPrefetchConfiguration>(
    {
      startTime: s.optional(s.dateTime()),
      endTime: s.dateTime(),
      recurringConsumption: recurringConsumptionSchema,
      recurringRetrieval: recurringRetrievalSchema,
      _keysMap: {
        startTime: "StartTime",
        endTime: "EndTime",
        recurringConsumption: "RecurringConsumption",
        recurringRetrieval: "RecurringRetrieval",
      },
    },
    { additionalProperties: s.json() },
  );
