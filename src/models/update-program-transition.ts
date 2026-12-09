import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateProgramTransition = {
  /** The date and time that the program is scheduled to start, in epoch milliseconds. */
  scheduledStartTimeMillis?: number;
  /** The duration of the live program in seconds. */
  durationMillis?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProgramTransitionSchema: Schema<UpdateProgramTransition> =
  s.object<UpdateProgramTransition>(
    {
      scheduledStartTimeMillis: s.optional(s.int()),
      durationMillis: s.optional(s.int()),
      _keysMap: {
        scheduledStartTimeMillis: "ScheduledStartTimeMillis",
        durationMillis: "DurationMillis",
      },
    },
    { additionalProperties: s.json() },
  );
