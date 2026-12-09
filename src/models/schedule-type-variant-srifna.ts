import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The frequency that MediaTailor creates prefetch schedules. SINGLE indicates that this schedule
 * applies to one ad break. RECURRING indicates that MediaTailor automatically creates a schedule
 * for each ad avail in a live event. For more information about the prefetch types and when you
 * might use each, see Prefetching ads in Elemental MediaTailor.
 */
export const ScheduleTypeVariantSrifna = {
  Single: "SINGLE",
  Recurring: "RECURRING",
} as const;
export type ScheduleTypeVariantSrifna =
  | (typeof ScheduleTypeVariantSrifna)[keyof typeof ScheduleTypeVariantSrifna]
  | (string & {});

export const scheduleTypeVariantSrifnaSchema: EnumSchema<ScheduleTypeVariantSrifna> =
  s.enumOf<ScheduleTypeVariantSrifna>(ScheduleTypeVariantSrifna);
