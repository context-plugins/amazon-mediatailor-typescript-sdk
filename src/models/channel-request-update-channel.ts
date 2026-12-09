import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { requestOutputItemSchema, type RequestOutputItem } from "./request-output-item.js";
import { slateSourceSchema, type SlateSource } from "./slate-source.js";
import { timeShiftConfigurationSchema, type TimeShiftConfiguration } from "./time-shift-configuration.js";

export type ChannelRequestUpdateChannel = {
  fillerSlate?: SlateSource;
  /** The channel's output properties. */
  outputs: RequestOutputItem[];
  timeShiftConfiguration?: TimeShiftConfiguration;
  /** The list of audiences defined in channel. */
  audiences?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelRequestUpdateChannelSchema: Schema<ChannelRequestUpdateChannel> =
  s.object<ChannelRequestUpdateChannel>(
    {
      fillerSlate: s.optional(s.lazy(() => slateSourceSchema)),
      outputs: s.array(s.lazy(() => requestOutputItemSchema)),
      timeShiftConfiguration: s.optional(s.lazy(() => timeShiftConfigurationSchema)),
      audiences: s.optional(s.array(s.string())),
      _keysMap: {
        fillerSlate: "FillerSlate",
        outputs: "Outputs",
        timeShiftConfiguration: "TimeShiftConfiguration",
        audiences: "Audiences",
      },
    },
    { additionalProperties: s.json() },
  );
