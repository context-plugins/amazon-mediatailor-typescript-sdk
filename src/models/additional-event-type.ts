import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AdditionalEventType = {
  Mute: "MUTE",
  Unmute: "UNMUTE",
  Pause: "PAUSE",
  Skip: "SKIP",
} as const;
export type AdditionalEventType =
  | (typeof AdditionalEventType)[keyof typeof AdditionalEventType]
  | (string & {});

export const additionalEventTypeSchema: EnumSchema<AdditionalEventType> =
  s.enumOf<AdditionalEventType>(AdditionalEventType);
