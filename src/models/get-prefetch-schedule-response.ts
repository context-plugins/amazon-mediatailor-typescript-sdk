import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { prefetchConsumptionSchema, type PrefetchConsumption } from "./prefetch-consumption.js";
import { prefetchRetrievalSchema, type PrefetchRetrieval } from "./prefetch-retrieval.js";
import {
  recurringPrefetchConfigurationSchema,
  type RecurringPrefetchConfiguration,
} from "./recurring-prefetch-configuration.js";
import { scheduleTypeSchema, type ScheduleType } from "./schedule-type.js";

export type GetPrefetchScheduleResponse = {
  /** The Amazon Resource Name (ARN) of the prefetch schedule. */
  arn?: string;
  consumption?: PrefetchConsumption;
  /**
   * The name of the prefetch schedule. The name must be unique among all prefetch schedules that
   * are associated with the specified playback configuration.
   */
  name?: string;
  /** The name of the playback configuration to create the prefetch schedule for. */
  playbackConfigurationName?: string;
  retrieval?: PrefetchRetrieval;
  /**
   * The frequency that MediaTailor creates prefetch schedules. SINGLE indicates that this schedule
   * applies to one ad break. RECURRING indicates that MediaTailor automatically creates a schedule
   * for each ad avail in a live event.
   */
  scheduleType?: ScheduleType;
  recurringPrefetchConfiguration?: RecurringPrefetchConfiguration;
  /**
   * An optional stream identifier that you can specify in order to prefetch for multiple streams
   * that use the same playback configuration.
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

export const getPrefetchScheduleResponseSchema: Schema<GetPrefetchScheduleResponse> =
  s.object<GetPrefetchScheduleResponse>(
    {
      arn: s.optional(s.string()),
      consumption: s.optional(s.lazy(() => prefetchConsumptionSchema)),
      name: s.optional(s.string()),
      playbackConfigurationName: s.optional(s.string()),
      retrieval: s.optional(s.lazy(() => prefetchRetrievalSchema)),
      scheduleType: s.optional(s.lazy(() => scheduleTypeSchema)),
      recurringPrefetchConfiguration: s.optional(s.lazy(() => recurringPrefetchConfigurationSchema)),
      streamId: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        arn: "Arn",
        consumption: "Consumption",
        name: "Name",
        playbackConfigurationName: "PlaybackConfigurationName",
        retrieval: "Retrieval",
        scheduleType: "ScheduleType",
        recurringPrefetchConfiguration: "RecurringPrefetchConfiguration",
        streamId: "StreamId",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
