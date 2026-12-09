import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpRequestCacheConfiguration = {
  /**
   * The lower bound, in seconds, on how long MediaTailor caches a response. MediaTailor also uses
   * this value as the cache duration when a response has no Cache-Control max-age directive.
   */
  ttlMinimumSeconds: number;
  /**
   * The upper bound, in seconds, on how long MediaTailor caches a response. This value must be
   * greater than or equal to TtlMinimumSeconds.
   */
  ttlMaximumSeconds: number;
  /**
   * A JSONata expression that MediaTailor evaluates to a custom cache key. By default, the cache
   * key is a hash of the HTTP URL, the request body, and the HTTP method; request headers are not
   * included. You can specify a custom cache key expression to vary caching by request headers and
   * more. The evaluated key must be smaller than 1 KB; otherwise the HTTP function will fail.
   */
  key?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpRequestCacheConfigurationSchema: Schema<HttpRequestCacheConfiguration> =
  s.object<HttpRequestCacheConfiguration>(
    {
      ttlMinimumSeconds: s.int(),
      ttlMaximumSeconds: s.int(),
      key: s.optional(s.string()),
      _keysMap: {
        ttlMinimumSeconds: "TtlMinimumSeconds",
        ttlMaximumSeconds: "TtlMaximumSeconds",
        key: "Key",
      },
    },
    { additionalProperties: s.json() },
  );
