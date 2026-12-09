import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of prefetch schedules that you want to list. SINGLE indicates that you want to list the
 * configured single prefetch schedules. RECURRING indicates that you want to list the configured
 * recurring prefetch schedules. ALL indicates that you want to list all configured prefetch
 * schedules.
 */
export const ScheduleTypePrefetchScheduleRequestListPrefetchSchedules = {
  Single: "SINGLE",
  Recurring: "RECURRING",
  All: "ALL",
} as const;
export type ScheduleTypePrefetchScheduleRequestListPrefetchSchedules =
  | (typeof ScheduleTypePrefetchScheduleRequestListPrefetchSchedules)[keyof typeof ScheduleTypePrefetchScheduleRequestListPrefetchSchedules]
  | (string & {});

export const scheduleTypePrefetchScheduleRequestListPrefetchSchedulesSchema: EnumSchema<ScheduleTypePrefetchScheduleRequestListPrefetchSchedules> =
  s.enumOf<ScheduleTypePrefetchScheduleRequestListPrefetchSchedules>(
    ScheduleTypePrefetchScheduleRequestListPrefetchSchedules,
  );
