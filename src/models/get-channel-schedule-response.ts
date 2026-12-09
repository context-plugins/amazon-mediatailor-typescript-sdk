import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleEntrySchema, type ScheduleEntry } from "./schedule-entry.js";

export type GetChannelScheduleResponse = {
  /** A list of schedule entries for the channel. */
  items?: ScheduleEntry[];
  /**
   * Pagination token returned by the list request when results exceed the maximum allowed. Use the
   * token to fetch the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getChannelScheduleResponseSchema: Schema<GetChannelScheduleResponse> =
  s.object<GetChannelScheduleResponse>(
    {
      items: s.optional(s.array(s.lazy(() => scheduleEntrySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
