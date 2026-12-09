import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduleTypePrefetchScheduleRequestListPrefetchSchedulesSchema,
  type ScheduleTypePrefetchScheduleRequestListPrefetchSchedules,
} from "./schedule-type-prefetch-schedule-request-list-prefetch-schedules.js";

export type PrefetchScheduleRequestListPrefetchSchedules = {
  /**
   * The maximum number of prefetch schedules that you want MediaTailor to return in response to the
   * current request. If there are more than MaxResults prefetch schedules, use the value of
   * NextToken in the response to get the next page of results. The default value is 100.
   * MediaTailor uses DynamoDB-based pagination, which means that a response might contain fewer
   * than MaxResults items, including 0 items, even when more results are available. To retrieve all
   * results, you must continue making requests using the NextToken value from each response until
   * the response no longer includes a NextToken value
   */
  maxResults?: number;
  /**
   * Pagination token returned by the list request when results exceed the maximum allowed. Use the
   * token to fetch the next page of results. For the first ListPrefetchSchedules request, omit this
   * value. For subsequent requests, get the value of NextToken from the previous response and
   * specify that value for NextToken in the request. Continue making requests until the response no
   * longer includes a NextToken value, which indicates that all results have been retrieved.
   */
  nextToken?: string;
  /**
   * The type of prefetch schedules that you want to list. SINGLE indicates that you want to list
   * the configured single prefetch schedules. RECURRING indicates that you want to list the
   * configured recurring prefetch schedules. ALL indicates that you want to list all configured
   * prefetch schedules.
   */
  scheduleType?: ScheduleTypePrefetchScheduleRequestListPrefetchSchedules;
  /**
   * An optional filtering parameter whereby MediaTailor filters the prefetch schedules to include
   * only specific streams.
   */
  streamId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prefetchScheduleRequestListPrefetchSchedulesSchema: Schema<PrefetchScheduleRequestListPrefetchSchedules> =
  s.object<PrefetchScheduleRequestListPrefetchSchedules>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      scheduleType: s.optional(s.lazy(() => scheduleTypePrefetchScheduleRequestListPrefetchSchedulesSchema)),
      streamId: s.optional(s.string()),
      _keysMap: {
        maxResults: "MaxResults",
        nextToken: "NextToken",
        scheduleType: "ScheduleType",
        streamId: "StreamId",
      },
    },
    { additionalProperties: s.json() },
  );
