import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AdMarkupType = {
  Daterange: "DATERANGE",
  Scte35Enhanced: "SCTE35_ENHANCED",
} as const;
export type AdMarkupType = (typeof AdMarkupType)[keyof typeof AdMarkupType] | (string & {});

export const adMarkupTypeSchema: EnumSchema<AdMarkupType> = s.enumOf<AdMarkupType>(AdMarkupType);
