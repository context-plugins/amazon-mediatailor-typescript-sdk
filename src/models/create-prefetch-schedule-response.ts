import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { prefetchConsumptionSchema, type PrefetchConsumption } from "./prefetch-consumption.js";
import { prefetchRetrievalSchema, type PrefetchRetrieval } from "./prefetch-retrieval.js";
import {
  recurringPrefetchConfigurationSchema,
  type RecurringPrefetchConfiguration,
} from "./recurring-prefetch-configuration.js";
import { scheduleTypeSchema, type ScheduleType } from "./schedule-type.js";

export type CreatePrefetchScheduleResponse = {
  /** The ARN to assign to the prefetch schedule. */
  arn?: string;
  consumption?: PrefetchConsumption;
  /** The name to assign to the prefetch schedule. */
  name?: string;
  /** The name to assign to the playback configuration. */
  playbackConfigurationName?: string;
  retrieval?: PrefetchRetrieval;
  recurringPrefetchConfiguration?: RecurringPrefetchConfiguration;
  /**
   * The frequency that MediaTailor creates prefetch schedules. SINGLE indicates that this schedule
   * applies to one ad break. RECURRING indicates that MediaTailor automatically creates a schedule
   * for each ad avail in a live event.
   */
  scheduleType?: ScheduleType;
  /**
   * An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that
   * use the same playback configuration. If StreamId is specified, MediaTailor returns all of the
   * prefetch schedules with an exact match on StreamId. If not specified, MediaTailor returns all
   * of the prefetch schedules for the playback configuration, regardless of StreamId.
   */
  streamId?: string;
  /**
   * The tags assigned to the prefetch schedule. Tags are key-value pairs that you can associate
   * with Amazon resources to help with organization, access control, and cost tracking. For more
   * information, see Tagging AWS Elemental MediaTailor Resources.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPrefetchScheduleResponseSchema: Schema<CreatePrefetchScheduleResponse> =
  s.object<CreatePrefetchScheduleResponse>(
    {
      arn: s.optional(s.string()),
      consumption: s.optional(s.lazy(() => prefetchConsumptionSchema)),
      name: s.optional(s.string()),
      playbackConfigurationName: s.optional(s.string()),
      retrieval: s.optional(s.lazy(() => prefetchRetrievalSchema)),
      recurringPrefetchConfiguration: s.optional(s.lazy(() => recurringPrefetchConfigurationSchema)),
      scheduleType: s.optional(s.lazy(() => scheduleTypeSchema)),
      streamId: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        arn: "Arn",
        consumption: "Consumption",
        name: "Name",
        playbackConfigurationName: "PlaybackConfigurationName",
        retrieval: "Retrieval",
        recurringPrefetchConfiguration: "RecurringPrefetchConfiguration",
        scheduleType: "ScheduleType",
        streamId: "StreamId",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
