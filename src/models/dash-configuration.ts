import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { originManifestTypeSchema, type OriginManifestType } from "./origin-manifest-type.js";

export type DashConfiguration = {
  /**
   * The URL that MediaTailor generates to initiate a playback session. The session uses server-side
   * reporting.
   */
  manifestEndpointPrefix?: string;
  /**
   * The dual-stack (IPv4 and IPv6) URL that MediaTailor generates to initiate a playback session.
   * The session uses server-side reporting.
   */
  dualStackManifestEndpointPrefix?: string;
  /**
   * The setting that controls whether MediaTailor includes the Location tag in DASH manifests.
   * MediaTailor populates the Location tag with the URL for manifest update requests, to be used by
   * players that don't support sticky redirects. Disable this if you have CDN routing rules set up
   * for accessing MediaTailor manifests, and you are either using client-side reporting or your
   * players support sticky HTTP redirects. Valid values are DISABLED and EMT_DEFAULT. The
   * EMT_DEFAULT setting enables the inclusion of the tag and is the default value.
   */
  mpdLocation?: string;
  /**
   * The setting that controls whether MediaTailor handles manifests from the origin server as
   * multi-period manifests or single-period manifests. If your origin server produces single-period
   * manifests, set this to SINGLE_PERIOD. The default setting is MULTI_PERIOD. For multi-period
   * manifests, omit this setting or set it to MULTI_PERIOD.
   */
  originManifestType?: OriginManifestType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dashConfigurationSchema: Schema<DashConfiguration> = s.object<DashConfiguration>(
  {
    manifestEndpointPrefix: s.optional(s.string()),
    dualStackManifestEndpointPrefix: s.optional(s.string()),
    mpdLocation: s.optional(s.string()),
    originManifestType: s.optional(s.lazy(() => originManifestTypeSchema)),
    _keysMap: {
      manifestEndpointPrefix: "ManifestEndpointPrefix",
      dualStackManifestEndpointPrefix: "DualStackManifestEndpointPrefix",
      mpdLocation: "MpdLocation",
      originManifestType: "OriginManifestType",
    },
  },
  { additionalProperties: s.json() },
);
