import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logTypeSchema, type LogType } from "./log-type.js";

export type ConfigureLogsChannelRequest = {
  /** The name of the channel. */
  channelName: string;
  /** The types of logs to collect. */
  logTypes: LogType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configureLogsChannelRequestSchema: Schema<ConfigureLogsChannelRequest> =
  s.object<ConfigureLogsChannelRequest>(
    {
      channelName: s.string(),
      logTypes: s.array(s.lazy(() => logTypeSchema)),
      _keysMap: {
        channelName: "ChannelName",
        logTypes: "LogTypes",
      },
    },
    { additionalProperties: s.json() },
  );
