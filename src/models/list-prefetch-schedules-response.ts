import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { prefetchScheduleSchema, type PrefetchSchedule } from "./prefetch-schedule.js";

export type ListPrefetchSchedulesResponse = {
  /**
   * Lists the prefetch schedules. An empty Items list doesn't mean there aren't more items to
   * fetch, just that that page was empty.
   */
  items?: PrefetchSchedule[];
  /**
   * Pagination token returned by the list request when results exceed the maximum allowed. Use the
   * token to fetch the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPrefetchSchedulesResponseSchema: Schema<ListPrefetchSchedulesResponse> =
  s.object<ListPrefetchSchedulesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => prefetchScheduleSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
