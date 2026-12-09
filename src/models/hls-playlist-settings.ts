import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adMarkupTypeSchema, type AdMarkupType } from "./ad-markup-type.js";

export type HlsPlaylistSettings = {
  /**
   * The total duration (in seconds) of each manifest. Minimum value: 30 seconds. Maximum value:
   * 3600 seconds.
   */
  manifestWindowSeconds?: number;
  /**
   * Determines the type of SCTE 35 tags to use in ad markup. Specify DATERANGE to use DATERANGE
   * tags (for live or VOD content). Specify SCTE35_ENHANCED to use EXT-X-CUE-OUT and EXT-X-CUE-IN
   * tags (for VOD content only).
   */
  adMarkupType?: AdMarkupType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsPlaylistSettingsSchema: Schema<HlsPlaylistSettings> = s.object<HlsPlaylistSettings>(
  {
    manifestWindowSeconds: s.optional(s.int()),
    adMarkupType: s.optional(s.array(s.lazy(() => adMarkupTypeSchema))),
    _keysMap: {
      manifestWindowSeconds: "ManifestWindowSeconds",
      adMarkupType: "AdMarkupType",
    },
  },
  { additionalProperties: s.json() },
);
