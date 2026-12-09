import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpPackageConfigurationSchema,
  type HttpPackageConfiguration,
} from "./http-package-configuration.js";

export type VodSource = {
  /** The ARN for the VOD source. */
  arn: string;
  /** The timestamp that indicates when the VOD source was created. */
  creationTime?: Date;
  /** The HTTP package configurations for the VOD source. */
  httpPackageConfigurations: HttpPackageConfiguration[];
  /** The timestamp that indicates when the VOD source was last modified. */
  lastModifiedTime?: Date;
  /** The name of the source location that the VOD source is associated with. */
  sourceLocationName: string;
  /**
   * The tags assigned to the VOD source. Tags are key-value pairs that you can associate with
   * Amazon resources to help with organization, access control, and cost tracking. For more
   * information, see Tagging AWS Elemental MediaTailor Resources.
   */
  tags?: Record<string, string>;
  /** The name of the VOD source. */
  vodSourceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vodSourceSchema: Schema<VodSource> = s.object<VodSource>(
  {
    arn: s.string(),
    creationTime: s.optional(s.dateTime()),
    httpPackageConfigurations: s.array(s.lazy(() => httpPackageConfigurationSchema)),
    lastModifiedTime: s.optional(s.dateTime()),
    sourceLocationName: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    vodSourceName: s.string(),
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
