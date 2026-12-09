import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { playbackModeSchema, type PlaybackMode } from "./playback-mode.js";
import { requestOutputItemSchema, type RequestOutputItem } from "./request-output-item.js";
import { slateSourceSchema, type SlateSource } from "./slate-source.js";
import { tierSchema, type Tier } from "./tier.js";
import { timeShiftConfigurationSchema, type TimeShiftConfiguration } from "./time-shift-configuration.js";

export type ChannelRequest = {
  fillerSlate?: SlateSource;
  /** The channel's output properties. */
  outputs: RequestOutputItem[];
  /**
   * The type of playback mode to use for this channel. LINEAR - The programs in the schedule play
   * once back-to-back in the schedule. LOOP - The programs in the schedule play back-to-back in an
   * endless loop. When the last program in the schedule stops playing, playback loops back to the
   * first program in the schedule.
   */
  playbackMode: PlaybackMode;
  /**
   * The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon
   * resources to help with organization, access control, and cost tracking. For more information,
   * see Tagging AWS Elemental MediaTailor Resources.
   */
  tags?: Record<string, string>;
  /** The tier of the channel. */
  tier?: Tier;
  timeShiftConfiguration?: TimeShiftConfiguration;
  /** The list of audiences defined in channel. */
  audiences?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelRequestSchema: Schema<ChannelRequest> = s.object<ChannelRequest>(
  {
    fillerSlate: s.optional(s.lazy(() => slateSourceSchema)),
    outputs: s.array(s.lazy(() => requestOutputItemSchema)),
    playbackMode: playbackModeSchema,
    tags: s.optional(s.record(s.string(), s.string())),
    tier: s.optional(s.lazy(() => tierSchema)),
    timeShiftConfiguration: s.optional(s.lazy(() => timeShiftConfigurationSchema)),
    audiences: s.optional(s.array(s.string())),
    _keysMap: {
      fillerSlate: "FillerSlate",
      outputs: "Outputs",
      playbackMode: "PlaybackMode",
      tags: "Tags",
      tier: "Tier",
      timeShiftConfiguration: "TimeShiftConfiguration",
      audiences: "Audiences",
    },
  },
  { additionalProperties: s.json() },
);
