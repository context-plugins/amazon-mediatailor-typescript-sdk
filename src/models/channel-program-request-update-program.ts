import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adBreakSchema, type AdBreak } from "./ad-break.js";
import { audienceMediaSchema, type AudienceMedia } from "./audience-media.js";
import {
  updateProgramScheduleConfigurationSchema,
  type UpdateProgramScheduleConfiguration,
} from "./update-program-schedule-configuration.js";

export type ChannelProgramRequestUpdateProgram = {
  /** The ad break configuration settings. */
  adBreaks?: AdBreak[];
  scheduleConfiguration: UpdateProgramScheduleConfiguration;
  /** The list of AudienceMedia defined in program. */
  audienceMedia?: AudienceMedia[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelProgramRequestUpdateProgramSchema: Schema<ChannelProgramRequestUpdateProgram> =
  s.object<ChannelProgramRequestUpdateProgram>(
    {
      adBreaks: s.optional(s.array(s.lazy(() => adBreakSchema))),
      scheduleConfiguration: updateProgramScheduleConfigurationSchema,
      audienceMedia: s.optional(s.array(s.lazy(() => audienceMediaSchema))),
      _keysMap: {
        adBreaks: "AdBreaks",
        scheduleConfiguration: "ScheduleConfiguration",
        audienceMedia: "AudienceMedia",
      },
    },
    { additionalProperties: s.json() },
  );
