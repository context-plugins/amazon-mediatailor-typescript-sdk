import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Returns the state whether the channel is running or not. */
export const ChannelStateUpdateChannelResponse = {
  Running: "RUNNING",
  Stopped: "STOPPED",
} as const;
export type ChannelStateUpdateChannelResponse =
  | (typeof ChannelStateUpdateChannelResponse)[keyof typeof ChannelStateUpdateChannelResponse]
  | (string & {});

export const channelStateUpdateChannelResponseSchema: EnumSchema<ChannelStateUpdateChannelResponse> =
  s.enumOf<ChannelStateUpdateChannelResponse>(ChannelStateUpdateChannelResponse);
