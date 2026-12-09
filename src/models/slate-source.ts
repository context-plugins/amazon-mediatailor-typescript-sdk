import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SlateSource = {
  /** The name of the source location where the slate VOD source is stored. */
  sourceLocationName?: string;
  /**
   * The slate VOD source name. The VOD source must already exist in a source location before it can
   * be used for slate.
   */
  vodSourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slateSourceSchema: Schema<SlateSource> = s.object<SlateSource>(
  {
    sourceLocationName: s.optional(s.string()),
    vodSourceName: s.optional(s.string()),
    _keysMap: {
      sourceLocationName: "SourceLocationName",
      vodSourceName: "VodSourceName",
    },
  },
  { additionalProperties: s.json() },
);
