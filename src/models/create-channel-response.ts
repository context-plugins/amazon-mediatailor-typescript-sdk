import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelStateSchema, type ChannelState } from "./channel-state.js";
import { responseOutputItemSchema, type ResponseOutputItem } from "./response-output-item.js";
import { slateSourceSchema, type SlateSource } from "./slate-source.js";
import { timeShiftConfigurationSchema, type TimeShiftConfiguration } from "./time-shift-configuration.js";

export type CreateChannelResponse = {
  /** The Amazon Resource Name (ARN) to assign to the channel. */
  arn?: string;
  /** The name to assign to the channel. */
  channelName?: string;
  /** Indicates whether the channel is in a running state or not. */
  channelState?: ChannelState;
  /** The timestamp of when the channel was created. */
  creationTime?: Date;
  fillerSlate?: SlateSource;
  /** The timestamp of when the channel was last modified. */
  lastModifiedTime?: Date;
  /** The output properties to assign to the channel. */
  outputs?: ResponseOutputItem[];
  /** The playback mode to assign to the channel. */
  playbackMode?: string;
  /**
   * The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon
   * resources to help with organization, access control, and cost tracking. For more information,
   * see Tagging AWS Elemental MediaTailor Resources.
   */
  tags?: Record<string, string>;
  /** The tier of the channel. */
  tier?: string;
  timeShiftConfiguration?: TimeShiftConfiguration;
  /** The list of audiences defined in channel. */
  audiences?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createChannelResponseSchema: Schema<CreateChannelResponse> = s.object<CreateChannelResponse>(
  {
    arn: s.optional(s.string()),
    channelName: s.optional(s.string()),
    channelState: s.optional(s.lazy(() => channelStateSchema)),
    creationTime: s.optional(s.dateTime()),
    fillerSlate: s.optional(s.lazy(() => slateSourceSchema)),
    lastModifiedTime: s.optional(s.dateTime()),
    outputs: s.optional(s.array(s.lazy(() => responseOutputItemSchema))),
    playbackMode: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    tier: s.optional(s.string()),
    timeShiftConfiguration: s.optional(s.lazy(() => timeShiftConfigurationSchema)),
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
      timeShiftConfiguration: "TimeShiftConfiguration",
      audiences: "Audiences",
    },
  },
  { additionalProperties: s.json() },
);
