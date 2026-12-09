import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpPackageConfigurationSchema,
  type HttpPackageConfiguration,
} from "./http-package-configuration.js";

export type CreateLiveSourceResponse = {
  /** The ARN to assign to the live source. */
  arn?: string;
  /** The time the live source was created. */
  creationTime?: Date;
  /** A list of HTTP package configuration parameters for this live source. */
  httpPackageConfigurations?: HttpPackageConfiguration[];
  /** The time the live source was last modified. */
  lastModifiedTime?: Date;
  /** The name to assign to the live source. */
  liveSourceName?: string;
  /** The name to assign to the source location of the live source. */
  sourceLocationName?: string;
  /**
   * The tags to assign to the live source. Tags are key-value pairs that you can associate with
   * Amazon resources to help with organization, access control, and cost tracking. For more
   * information, see Tagging AWS Elemental MediaTailor Resources.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLiveSourceResponseSchema: Schema<CreateLiveSourceResponse> =
  s.object<CreateLiveSourceResponse>(
    {
      arn: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      httpPackageConfigurations: s.optional(s.array(s.lazy(() => httpPackageConfigurationSchema))),
      lastModifiedTime: s.optional(s.dateTime()),
      liveSourceName: s.optional(s.string()),
      sourceLocationName: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        arn: "Arn",
        creationTime: "CreationTime",
        httpPackageConfigurations: "HttpPackageConfigurations",
        lastModifiedTime: "LastModifiedTime",
        liveSourceName: "LiveSourceName",
        sourceLocationName: "SourceLocationName",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
