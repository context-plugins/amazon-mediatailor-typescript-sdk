import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the channel is in a running state or not. */
export const ChannelState = {
  Running: "RUNNING",
  Stopped: "STOPPED",
} as const;
export type ChannelState = (typeof ChannelState)[keyof typeof ChannelState] | (string & {});

export const channelStateSchema: EnumSchema<ChannelState> = s.enumOf<ChannelState>(ChannelState);
