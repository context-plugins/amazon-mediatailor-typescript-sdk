import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CdnConfiguration = {
  /**
   * A non-default content delivery network (CDN) to serve ad segments. By default, AWS Elemental
   * MediaTailor uses Amazon CloudFront with default cache settings as its CDN for ad segments. To
   * set up an alternate CDN, create a rule in your CDN for the origin
   * ads.mediatailor.&lt;region&gt;.amazonaws.com. Then specify the rule's name in this
   * AdSegmentUrlPrefix. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as
   * the source for ad segments.
   */
  adSegmentUrlPrefix?: string;
  /**
   * A content delivery network (CDN) to cache content segments, so that content requests don’t
   * always have to go to the origin server. First, create a rule in your CDN for the content
   * segment origin server. Then specify the rule's name in this ContentSegmentUrlPrefix. When AWS
   * Elemental MediaTailor serves a manifest, it reports your CDN as the source for content
   * segments.
   */
  contentSegmentUrlPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cdnConfigurationSchema: Schema<CdnConfiguration> = s.object<CdnConfiguration>(
  {
    adSegmentUrlPrefix: s.optional(s.string()),
    contentSegmentUrlPrefix: s.optional(s.string()),
    _keysMap: {
      adSegmentUrlPrefix: "AdSegmentUrlPrefix",
      contentSegmentUrlPrefix: "ContentSegmentUrlPrefix",
    },
  },
  { additionalProperties: s.json() },
);
