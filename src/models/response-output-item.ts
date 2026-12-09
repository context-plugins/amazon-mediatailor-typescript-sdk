import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dashPlaylistSettingsSchema, type DashPlaylistSettings } from "./dash-playlist-settings.js";
import { hlsPlaylistSettingsSchema, type HlsPlaylistSettings } from "./hls-playlist-settings.js";

export type ResponseOutputItem = {
  dashPlaylistSettings?: DashPlaylistSettings;
  hlsPlaylistSettings?: HlsPlaylistSettings;
  /**
   * The name of the manifest for the channel that will appear in the channel output's playback URL.
   */
  manifestName: string;
  /** The URL that your player uses for playback. */
  playbackUrl: string;
  /** The dual-stack (IPv4 and IPv6) URL that your player uses for playback. */
  dualStackPlaybackUrl?: string;
  /** A string used to associate a package configuration source group with a channel output. */
  sourceGroup: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const responseOutputItemSchema: Schema<ResponseOutputItem> = s.object<ResponseOutputItem>(
  {
    dashPlaylistSettings: s.optional(s.lazy(() => dashPlaylistSettingsSchema)),
    hlsPlaylistSettings: s.optional(s.lazy(() => hlsPlaylistSettingsSchema)),
    manifestName: s.string(),
    playbackUrl: s.string(),
    dualStackPlaybackUrl: s.optional(s.string()),
    sourceGroup: s.string(),
    _keysMap: {
      dashPlaylistSettings: "DashPlaylistSettings",
      hlsPlaylistSettings: "HlsPlaylistSettings",
      manifestName: "ManifestName",
      playbackUrl: "PlaybackUrl",
      dualStackPlaybackUrl: "DualStackPlaybackUrl",
      sourceGroup: "SourceGroup",
    },
  },
  { additionalProperties: s.json() },
);
