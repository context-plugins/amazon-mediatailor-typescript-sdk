import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdsPersonalizationTimeouts = {
  /**
   * The maximum time, in milliseconds, that MediaTailor waits for a single ad decision server
   * response during live or VOD playback. The default is 3000.
   */
  adsRequestTimeoutMilliseconds?: number;
  /**
   * The maximum total time, in milliseconds, that MediaTailor spends on ad decision server activity
   * for live manifests, including making requests, waiting for responses, and following VAST
   * wrapper redirects. The default is 10000.
   */
  liveMaximumAdsPersonalizationTimeMilliseconds?: number;
  /**
   * The maximum total time, in milliseconds, that MediaTailor spends on ad decision server activity
   * for VOD manifests, including making requests, waiting for responses, and following VAST wrapper
   * redirects. The default is 10000.
   */
  vodMaximumAdsPersonalizationTimeMilliseconds?: number;
  /**
   * The maximum time, in milliseconds, that MediaTailor waits for a single ad decision server
   * response during prefetch retrieval. If not set, the value of AdsRequestTimeoutMilliseconds is
   * used.
   */
  prefetchAdsRequestTimeoutMilliseconds?: number;
  /**
   * The maximum total time, in milliseconds, that MediaTailor spends on ad decision server activity
   * during prefetch retrieval, including making requests, waiting for responses, and following VAST
   * wrapper redirects.
   */
  prefetchMaximumAdsPersonalizationTimeMilliseconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adsPersonalizationTimeoutsSchema: Schema<AdsPersonalizationTimeouts> =
  s.object<AdsPersonalizationTimeouts>(
    {
      adsRequestTimeoutMilliseconds: s.optional(s.int()),
      liveMaximumAdsPersonalizationTimeMilliseconds: s.optional(s.int()),
      vodMaximumAdsPersonalizationTimeMilliseconds: s.optional(s.int()),
      prefetchAdsRequestTimeoutMilliseconds: s.optional(s.int()),
      prefetchMaximumAdsPersonalizationTimeMilliseconds: s.optional(s.int()),
      _keysMap: {
        adsRequestTimeoutMilliseconds: "AdsRequestTimeoutMilliseconds",
        liveMaximumAdsPersonalizationTimeMilliseconds: "LiveMaximumAdsPersonalizationTimeMilliseconds",
        vodMaximumAdsPersonalizationTimeMilliseconds: "VodMaximumAdsPersonalizationTimeMilliseconds",
        prefetchAdsRequestTimeoutMilliseconds: "PrefetchAdsRequestTimeoutMilliseconds",
        prefetchMaximumAdsPersonalizationTimeMilliseconds:
          "PrefetchMaximumAdsPersonalizationTimeMilliseconds",
      },
    },
    { additionalProperties: s.json() },
  );
