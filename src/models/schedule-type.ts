import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The frequency that MediaTailor creates prefetch schedules. SINGLE indicates that this schedule
 * applies to one ad break. RECURRING indicates that MediaTailor automatically creates a schedule
 * for each ad avail in a live event.
 */
export const ScheduleType = {
  Single: "SINGLE",
  Recurring: "RECURRING",
} as const;
export type ScheduleType = (typeof ScheduleType)[keyof typeof ScheduleType] | (string & {});

export const scheduleTypeSchema: EnumSchema<ScheduleType> = s.enumOf<ScheduleType>(ScheduleType);
