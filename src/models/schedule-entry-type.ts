import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of schedule entry. */
export const ScheduleEntryType = {
  Program: "PROGRAM",
  FillerSlate: "FILLER_SLATE",
  AlternateMedia: "ALTERNATE_MEDIA",
} as const;
export type ScheduleEntryType = (typeof ScheduleEntryType)[keyof typeof ScheduleEntryType] | (string & {});

export const scheduleEntryTypeSchema: EnumSchema<ScheduleEntryType> =
  s.enumOf<ScheduleEntryType>(ScheduleEntryType);
