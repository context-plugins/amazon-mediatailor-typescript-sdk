import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clipRangeSchema, type ClipRange } from "./clip-range.js";
import { updateProgramTransitionSchema, type UpdateProgramTransition } from "./update-program-transition.js";

export type UpdateProgramScheduleConfiguration = {
  transition?: UpdateProgramTransition;
  clipRange?: ClipRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProgramScheduleConfigurationSchema: Schema<UpdateProgramScheduleConfiguration> =
  s.object<UpdateProgramScheduleConfiguration>(
    {
      transition: s.optional(s.lazy(() => updateProgramTransitionSchema)),
      clipRange: s.optional(s.lazy(() => clipRangeSchema)),
      _keysMap: {
        transition: "Transition",
        clipRange: "ClipRange",
      },
    },
    { additionalProperties: s.json() },
  );
