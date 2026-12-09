import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleAdBreakSchema, type ScheduleAdBreak } from "./schedule-ad-break.js";
import { scheduleEntryTypeSchema, type ScheduleEntryType } from "./schedule-entry-type.js";

export type ScheduleEntry = {
  /** The approximate duration of this program, in seconds. */
  approximateDurationSeconds?: number;
  /** The approximate time that the program will start playing. */
  approximateStartTime?: Date;
  /** The ARN of the program. */
  arn: string;
  /** The name of the channel that uses this schedule. */
  channelName: string;
  /** The name of the live source used for the program. */
  liveSourceName?: string;
  /** The name of the program. */
  programName: string;
  /** The schedule's ad break properties. */
  scheduleAdBreaks?: ScheduleAdBreak[];
  /** The type of schedule entry. */
  scheduleEntryType?: ScheduleEntryType;
  /** The name of the source location. */
  sourceLocationName: string;
  /** The name of the VOD source. */
  vodSourceName?: string;
  /** The list of audiences defined in ScheduleEntry. */
  audiences?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleEntrySchema: Schema<ScheduleEntry> = s.object<ScheduleEntry>(
  {
    approximateDurationSeconds: s.optional(s.int()),
    approximateStartTime: s.optional(s.dateTime()),
    arn: s.string(),
    channelName: s.string(),
    liveSourceName: s.optional(s.string()),
    programName: s.string(),
    scheduleAdBreaks: s.optional(s.array(s.lazy(() => scheduleAdBreakSchema))),
    scheduleEntryType: s.optional(s.lazy(() => scheduleEntryTypeSchema)),
    sourceLocationName: s.string(),
    vodSourceName: s.optional(s.string()),
    audiences: s.optional(s.array(s.string())),
    _keysMap: {
      approximateDurationSeconds: "ApproximateDurationSeconds",
      approximateStartTime: "ApproximateStartTime",
      arn: "Arn",
      channelName: "ChannelName",
      liveSourceName: "LiveSourceName",
      programName: "ProgramName",
      scheduleAdBreaks: "ScheduleAdBreaks",
      scheduleEntryType: "ScheduleEntryType",
      sourceLocationName: "SourceLocationName",
      vodSourceName: "VodSourceName",
      audiences: "Audiences",
    },
  },
  { additionalProperties: s.json() },
);
