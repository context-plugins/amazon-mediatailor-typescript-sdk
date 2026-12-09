import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DashPlaylistSettings = {
  /**
   * The total duration (in seconds) of each manifest. Minimum value: 30 seconds. Maximum value:
   * 3600 seconds.
   */
  manifestWindowSeconds?: number;
  /**
   * Minimum amount of content (measured in seconds) that a player must keep available in the
   * buffer. Minimum value: 2 seconds. Maximum value: 60 seconds.
   */
  minBufferTimeSeconds?: number;
  /**
   * Minimum amount of time (in seconds) that the player should wait before requesting updates to
   * the manifest. Minimum value: 2 seconds. Maximum value: 60 seconds.
   */
  minUpdatePeriodSeconds?: number;
  /**
   * Amount of time (in seconds) that the player should be from the live point at the end of the
   * manifest. Minimum value: 2 seconds. Maximum value: 60 seconds.
   */
  suggestedPresentationDelaySeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dashPlaylistSettingsSchema: Schema<DashPlaylistSettings> = s.object<DashPlaylistSettings>(
  {
    manifestWindowSeconds: s.optional(s.int()),
    minBufferTimeSeconds: s.optional(s.int()),
    minUpdatePeriodSeconds: s.optional(s.int()),
    suggestedPresentationDelaySeconds: s.optional(s.int()),
    _keysMap: {
      manifestWindowSeconds: "ManifestWindowSeconds",
      minBufferTimeSeconds: "MinBufferTimeSeconds",
      minUpdatePeriodSeconds: "MinUpdatePeriodSeconds",
      suggestedPresentationDelaySeconds: "SuggestedPresentationDelaySeconds",
    },
  },
  { additionalProperties: s.json() },
);
