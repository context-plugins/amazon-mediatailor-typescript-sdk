import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clipRangeSchema, type ClipRange } from "./clip-range.js";
import { transitionSchema, type Transition } from "./transition.js";

export type ScheduleConfiguration = {
  transition: Transition;
  clipRange?: ClipRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleConfigurationSchema: Schema<ScheduleConfiguration> = s.object<ScheduleConfiguration>(
  {
    transition: transitionSchema,
    clipRange: s.optional(s.lazy(() => clipRangeSchema)),
    _keysMap: {
      transition: "Transition",
      clipRange: "ClipRange",
    },
  },
  { additionalProperties: s.json() },
);
