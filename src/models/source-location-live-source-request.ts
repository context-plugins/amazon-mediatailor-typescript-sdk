import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpPackageConfigurationSchema,
  type HttpPackageConfiguration,
} from "./http-package-configuration.js";

export type SourceLocationLiveSourceRequest = {
  /** A list of HTTP package configuration parameters for this live source. */
  httpPackageConfigurations: HttpPackageConfiguration[];
  /**
   * The tags to assign to the live source. Tags are key-value pairs that you can associate with
   * Amazon resources to help with organization, access control, and cost tracking. For more
   * information, see Tagging AWS Elemental MediaTailor Resources.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceLocationLiveSourceRequestSchema: Schema<SourceLocationLiveSourceRequest> =
  s.object<SourceLocationLiveSourceRequest>(
    {
      httpPackageConfigurations: s.array(s.lazy(() => httpPackageConfigurationSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        httpPackageConfigurations: "HttpPackageConfigurations",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
