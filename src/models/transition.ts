import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relativePositionSchema, type RelativePosition } from "./relative-position.js";

export type Transition = {
  /** The duration of the live program in seconds. */
  durationMillis?: number;
  /** The position where this program will be inserted relative to the RelativePosition. */
  relativePosition: RelativePosition;
  /**
   * The name of the program that this program will be inserted next to, as defined by
   * RelativePosition.
   */
  relativeProgram?: string;
  /** The date and time that the program is scheduled to start, in epoch milliseconds. */
  scheduledStartTimeMillis?: number;
  /**
   * Defines when the program plays in the schedule. You can set the value to ABSOLUTE or RELATIVE.
   * ABSOLUTE - The program plays at a specific wall clock time. This setting can only be used for
   * channels using the LINEAR PlaybackMode. Note the following considerations when using ABSOLUTE
   * transitions: If the preceding program in the schedule has a duration that extends past the wall
   * clock time, MediaTailor truncates the preceding program on a common segment boundary. If there
   * are gaps in playback, MediaTailor plays the FillerSlate you configured for your linear channel.
   * RELATIVE - The program is inse
   */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitionSchema: Schema<Transition> = s.object<Transition>(
  {
    durationMillis: s.optional(s.int()),
    relativePosition: relativePositionSchema,
    relativeProgram: s.optional(s.string()),
    scheduledStartTimeMillis: s.optional(s.int()),
    type: s.string(),
    _keysMap: {
      durationMillis: "DurationMillis",
      relativePosition: "RelativePosition",
      relativeProgram: "RelativeProgram",
      scheduledStartTimeMillis: "ScheduledStartTimeMillis",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
