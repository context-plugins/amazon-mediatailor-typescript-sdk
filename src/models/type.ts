import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The streaming protocol for this package configuration. Supported values are HLS and DASH. */
export const Type = {
  Dash: "DASH",
  Hls: "HLS",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
