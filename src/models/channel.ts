import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logConfigurationForChannelSchema,
  type LogConfigurationForChannel,
} from "./log-configuration-for-channel.js";
import { responseOutputItemSchema, type ResponseOutputItem } from "./response-output-item.js";
import { slateSourceSchema, type SlateSource } from "./slate-source.js";

export type Channel = {
  /** The ARN of the channel. */
  arn: string;
  /** The name of the channel. */
  channelName: string;
  /** Returns the state whether the channel is running or not. */
  channelState: string;
  /** The timestamp of when the channel was created. */
  creationTime?: Date;
  fillerSlate?: SlateSource;
  /** The timestamp of when the channel was last modified. */
  lastModifiedTime?: Date;
  /** The channel's output properties. */
  outputs: ResponseOutputItem[];
  /**
   * The type of playback mode for this channel. LINEAR - Programs play back-to-back only once. LOOP
   * - Programs play back-to-back in an endless loop. When the last program in the schedule plays,
   * playback loops back to the first program in the schedule.
   */
  playbackMode: string;
  /**
   * The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon
   * resources to help with organization, access control, and cost tracking. For more information,
   * see Tagging AWS Elemental MediaTailor Resources.
   */
  tags?: Record<string, string>;
  /** The tier for this channel. STANDARD tier channels can contain live programs. */
  tier: string;
  logConfiguration: LogConfigurationForChannel;
  /** The list of audiences defined in channel. */
  audiences?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelSchema: Schema<Channel> = s.object<Channel>(
  {
    arn: s.string(),
    channelName: s.string(),
    channelState: s.string(),
    creationTime: s.optional(s.dateTime()),
    fillerSlate: s.optional(s.lazy(() => slateSourceSchema)),
    lastModifiedTime: s.optional(s.dateTime()),
    outputs: s.array(s.lazy(() => responseOutputItemSchema)),
    playbackMode: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    tier: s.string(),
    logConfiguration: logConfigurationForChannelSchema,
    audiences: s.optional(s.array(s.string())),
    _keysMap: {
      arn: "Arn",
      channelName: "ChannelName",
      channelState: "ChannelState",
      creationTime: "CreationTime",
      fillerSlate: "FillerSlate",
      lastModifiedTime: "LastModifiedTime",
      outputs: "Outputs",
      playbackMode: "PlaybackMode",
      tags: "Tags",
      tier: "Tier",
      logConfiguration: "LogConfiguration",
      audiences: "Audiences",
    },
  },
  { additionalProperties: s.json() },
);
