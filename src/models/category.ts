import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The category that MediaTailor assigns to the alert. */
export const Category = {
  SchedulingError: "SCHEDULING_ERROR",
  PlaybackWarning: "PLAYBACK_WARNING",
  Info: "INFO",
} as const;
export type Category = (typeof Category)[keyof typeof Category] | (string & {});

export const categorySchema: EnumSchema<Category> = s.enumOf<Category>(Category);
