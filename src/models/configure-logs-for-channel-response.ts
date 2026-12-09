import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logTypeSchema, type LogType } from "./log-type.js";

export type ConfigureLogsForChannelResponse = {
  /** The name of the channel. */
  channelName?: string;
  /** The types of logs collected. */
  logTypes?: LogType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configureLogsForChannelResponseSchema: Schema<ConfigureLogsForChannelResponse> =
  s.object<ConfigureLogsForChannelResponse>(
    {
      channelName: s.optional(s.string()),
      logTypes: s.optional(s.array(s.lazy(() => logTypeSchema))),
      _keysMap: {
        channelName: "ChannelName",
        logTypes: "LogTypes",
      },
    },
    { additionalProperties: s.json() },
  );
