import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdsPersonalizationConcurrency = {
  /**
   * The maximum number of simultaneous requests that MediaTailor makes to the ad decision server
   * per manifest request. The default is 1.
   */
  maxConcurrentAdsRequests?: number;
  /**
   * Enables parallel processing of ad decision server requests in VOD workflows when the ADS
   * returns VAST responses. The default is false.
   */
  enableVodVastParallelization?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adsPersonalizationConcurrencySchema: Schema<AdsPersonalizationConcurrency> =
  s.object<AdsPersonalizationConcurrency>(
    {
      maxConcurrentAdsRequests: s.optional(s.int()),
      enableVodVastParallelization: s.optional(s.boolean()),
      _keysMap: {
        maxConcurrentAdsRequests: "MaxConcurrentAdsRequests",
        enableVodVastParallelization: "EnableVodVastParallelization",
      },
    },
    { additionalProperties: s.json() },
  );
