import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dashPlaylistSettingsSchema, type DashPlaylistSettings } from "./dash-playlist-settings.js";
import { hlsPlaylistSettingsSchema, type HlsPlaylistSettings } from "./hls-playlist-settings.js";

export type RequestOutputItem = {
  dashPlaylistSettings?: DashPlaylistSettings;
  hlsPlaylistSettings?: HlsPlaylistSettings;
  /** The name of the manifest for the channel. The name appears in the PlaybackUrl. */
  manifestName: string;
  /** A string used to match which HttpPackageConfiguration is used for each VodSource. */
  sourceGroup: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestOutputItemSchema: Schema<RequestOutputItem> = s.object<RequestOutputItem>(
  {
    dashPlaylistSettings: s.optional(s.lazy(() => dashPlaylistSettingsSchema)),
    hlsPlaylistSettings: s.optional(s.lazy(() => hlsPlaylistSettingsSchema)),
    manifestName: s.string(),
    sourceGroup: s.string(),
    _keysMap: {
      dashPlaylistSettings: "DashPlaylistSettings",
      hlsPlaylistSettings: "HlsPlaylistSettings",
      manifestName: "ManifestName",
      sourceGroup: "SourceGroup",
    },
  },
  { additionalProperties: s.json() },
);
