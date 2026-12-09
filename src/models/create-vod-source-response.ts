import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpPackageConfigurationSchema,
  type HttpPackageConfiguration,
} from "./http-package-configuration.js";

export type CreateVodSourceResponse = {
  /** The ARN to assign to this VOD source. */
  arn?: string;
  /** The time the VOD source was created. */
  creationTime?: Date;
  /** A list of HTTP package configuration parameters for this VOD source. */
  httpPackageConfigurations?: HttpPackageConfiguration[];
  /** The time the VOD source was last modified. */
  lastModifiedTime?: Date;
  /** The name to assign to the source location for this VOD source. */
  sourceLocationName?: string;
  /**
   * The tags to assign to the VOD source. Tags are key-value pairs that you can associate with
   * Amazon resources to help with organization, access control, and cost tracking. For more
   * information, see Tagging AWS Elemental MediaTailor Resources.
   */
  tags?: Record<string, string>;
  /** The name to assign to the VOD source. */
  vodSourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVodSourceResponseSchema: Schema<CreateVodSourceResponse> =
  s.object<CreateVodSourceResponse>(
    {
      arn: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      httpPackageConfigurations: s.optional(s.array(s.lazy(() => httpPackageConfigurationSchema))),
      lastModifiedTime: s.optional(s.dateTime()),
      sourceLocationName: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      vodSourceName: s.optional(s.string()),
      _keysMap: {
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
