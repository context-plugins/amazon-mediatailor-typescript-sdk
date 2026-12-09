import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adBreakOpportunitySchema, type AdBreakOpportunity } from "./ad-break-opportunity.js";
import {
  httpPackageConfigurationSchema,
  type HttpPackageConfiguration,
} from "./http-package-configuration.js";

export type DescribeVodSourceResponse = {
  /** The ad break opportunities within the VOD source. */
  adBreakOpportunities?: AdBreakOpportunity[];
  /** The ARN of the VOD source. */
  arn?: string;
  /** The timestamp that indicates when the VOD source was created. */
  creationTime?: Date;
  /** The HTTP package configurations. */
  httpPackageConfigurations?: HttpPackageConfiguration[];
  /** The last modified time of the VOD source. */
  lastModifiedTime?: Date;
  /** The name of the source location associated with the VOD source. */
  sourceLocationName?: string;
  /**
   * The tags assigned to the VOD source. Tags are key-value pairs that you can associate with
   * Amazon resources to help with organization, access control, and cost tracking. For more
   * information, see Tagging AWS Elemental MediaTailor Resources.
   */
  tags?: Record<string, string>;
  /** The name of the VOD source. */
  vodSourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVodSourceResponseSchema: Schema<DescribeVodSourceResponse> =
  s.object<DescribeVodSourceResponse>(
    {
      adBreakOpportunities: s.optional(s.array(s.lazy(() => adBreakOpportunitySchema))),
      arn: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      httpPackageConfigurations: s.optional(s.array(s.lazy(() => httpPackageConfigurationSchema))),
      lastModifiedTime: s.optional(s.dateTime()),
      sourceLocationName: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      vodSourceName: s.optional(s.string()),
      _keysMap: {
        adBreakOpportunities: "AdBreakOpportunities",
        arn: "Arn",
        creationTime: "CreationTime",
        httpPackageConfigurations: "HttpPackageConfigurations",
        lastModifiedTime: "LastModifiedTime",
        sourceLocationName: "SourceLocationName",
        tags: "Tags",
        vodSourceName: "VodSourceName",
      },
    },
    { additionalProperties: s.json() },
  );
