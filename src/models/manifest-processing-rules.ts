import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adMarkerPassthroughSchema, type AdMarkerPassthrough } from "./ad-marker-passthrough.js";

export type ManifestProcessingRules = {
  adMarkerPassthrough?: AdMarkerPassthrough;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const manifestProcessingRulesSchema: Schema<ManifestProcessingRules> =
  s.object<ManifestProcessingRules>(
    {
      adMarkerPassthrough: s.optional(s.lazy(() => adMarkerPassthroughSchema)),
      _keysMap: {
        adMarkerPassthrough: "AdMarkerPassthrough",
      },
    },
    { additionalProperties: s.json() },
  );
