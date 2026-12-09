import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The position where this program will be inserted relative to the RelativePosition. */
export const RelativePosition = {
  BeforeProgram: "BEFORE_PROGRAM",
  AfterProgram: "AFTER_PROGRAM",
} as const;
export type RelativePosition = (typeof RelativePosition)[keyof typeof RelativePosition] | (string & {});

export const relativePositionSchema: EnumSchema<RelativePosition> =
  s.enumOf<RelativePosition>(RelativePosition);
