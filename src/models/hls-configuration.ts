import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HlsConfiguration = {
  /**
   * The URL that MediaTailor generates to initiate a playback session for devices that support
   * Apple HLS. The session uses server-side reporting.
   */
  manifestEndpointPrefix?: string;
  /**
   * The dual-stack (IPv4 and IPv6) URL that MediaTailor generates to initiate a playback session
   * for devices that support Apple HLS. The session uses server-side reporting.
   */
  dualStackManifestEndpointPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsConfigurationSchema: Schema<HlsConfiguration> = s.object<HlsConfiguration>(
  {
    manifestEndpointPrefix: s.optional(s.string()),
    dualStackManifestEndpointPrefix: s.optional(s.string()),
    _keysMap: {
      manifestEndpointPrefix: "ManifestEndpointPrefix",
      dualStackManifestEndpointPrefix: "DualStackManifestEndpointPrefix",
    },
  },
  { additionalProperties: s.json() },
);
