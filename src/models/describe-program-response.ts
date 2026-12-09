import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adBreakSchema, type AdBreak } from "./ad-break.js";
import { audienceMediaSchema, type AudienceMedia } from "./audience-media.js";
import { clipRangeSchema, type ClipRange } from "./clip-range.js";

export type DescribeProgramResponse = {
  /** The ad break configuration settings. */
  adBreaks?: AdBreak[];
  /** The ARN of the program. */
  arn?: string;
  /** The name of the channel that the program belongs to. */
  channelName?: string;
  /** The timestamp of when the program was created. */
  creationTime?: Date;
  /** The name of the LiveSource for this Program. */
  liveSourceName?: string;
  /** The name of the program. */
  programName?: string;
  /**
   * The date and time that the program is scheduled to start in ISO 8601 format and Coordinated
   * Universal Time (UTC). For example, the value 2021-03-27T17:48:16.751Z represents March 27, 2021
   * at 17:48:16.751 UTC.
   */
  scheduledStartTime?: Date;
  /** The source location name. */
  sourceLocationName?: string;
  /** The name that's used to refer to a VOD source. */
  vodSourceName?: string;
  clipRange?: ClipRange;
  /** The duration of the live program in milliseconds. */
  durationMillis?: number;
  /** The list of AudienceMedia defined in program. */
  audienceMedia?: AudienceMedia[];
  /**
   * The tags assigned to the program. Tags are key-value pairs that you can associate with Amazon
   * resources to help with organization, access control, and cost tracking. For more information,
   * see Tagging AWS Elemental MediaTailor Resources.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeProgramResponseSchema: Schema<DescribeProgramResponse> =
  s.object<DescribeProgramResponse>(
    {
      adBreaks: s.optional(s.array(s.lazy(() => adBreakSchema))),
      arn: s.optional(s.string()),
      channelName: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      liveSourceName: s.optional(s.string()),
      programName: s.optional(s.string()),
      scheduledStartTime: s.optional(s.dateTime()),
      sourceLocationName: s.optional(s.string()),
      vodSourceName: s.optional(s.string()),
      clipRange: s.optional(s.lazy(() => clipRangeSchema)),
      durationMillis: s.optional(s.int()),
      audienceMedia: s.optional(s.array(s.lazy(() => audienceMediaSchema))),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        adBreaks: "AdBreaks",
        arn: "Arn",
        channelName: "ChannelName",
        creationTime: "CreationTime",
        liveSourceName: "LiveSourceName",
        programName: "ProgramName",
        scheduledStartTime: "ScheduledStartTime",
        sourceLocationName: "SourceLocationName",
        vodSourceName: "VodSourceName",
        clipRange: "ClipRange",
        durationMillis: "DurationMillis",
        audienceMedia: "AudienceMedia",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
