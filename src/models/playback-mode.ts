import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of playback mode to use for this channel. LINEAR - The programs in the schedule play
 * once back-to-back in the schedule. LOOP - The programs in the schedule play back-to-back in an
 * endless loop. When the last program in the schedule stops playing, playback loops back to the
 * first program in the schedule.
 */
export const PlaybackMode = {
  Loop: "LOOP",
  Linear: "LINEAR",
} as const;
export type PlaybackMode = (typeof PlaybackMode)[keyof typeof PlaybackMode] | (string & {});

export const playbackModeSchema: EnumSchema<PlaybackMode> = s.enumOf<PlaybackMode>(PlaybackMode);
