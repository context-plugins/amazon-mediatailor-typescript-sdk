import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adBreakSchema, type AdBreak } from "./ad-break.js";
import { audienceMediaSchema, type AudienceMedia } from "./audience-media.js";
import { scheduleConfigurationSchema, type ScheduleConfiguration } from "./schedule-configuration.js";

export type ChannelProgramRequest = {
  /** The ad break configuration settings. */
  adBreaks?: AdBreak[];
  /** The name of the LiveSource for this Program. */
  liveSourceName?: string;
  scheduleConfiguration: ScheduleConfiguration;
  /** The name of the source location. */
  sourceLocationName: string;
  /** The name that's used to refer to a VOD source. */
  vodSourceName?: string;
  /** The list of AudienceMedia defined in program. */
  audienceMedia?: AudienceMedia[];
  /**
   * The tags to assign to the program. Tags are key-value pairs that you can associate with Amazon
   * resources to help with organization, access control, and cost tracking. For more information,
   * see Tagging AWS Elemental MediaTailor Resources.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelProgramRequestSchema: Schema<ChannelProgramRequest> = s.object<ChannelProgramRequest>(
  {
    adBreaks: s.optional(s.array(s.lazy(() => adBreakSchema))),
    liveSourceName: s.optional(s.string()),
    scheduleConfiguration: scheduleConfigurationSchema,
    sourceLocationName: s.string(),
    vodSourceName: s.optional(s.string()),
    audienceMedia: s.optional(s.array(s.lazy(() => audienceMediaSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      adBreaks: "AdBreaks",
      liveSourceName: "LiveSourceName",
      scheduleConfiguration: "ScheduleConfiguration",
      sourceLocationName: "SourceLocationName",
      vodSourceName: "VodSourceName",
      audienceMedia: "AudienceMedia",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
