import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type HttpPackageConfiguration = {
  /**
   * The relative path to the URL for this VOD source. This is combined with
   * SourceLocation::HttpConfiguration::BaseUrl to form a valid URL.
   */
  path: string;
  /** The name of the source group. This has to match one of the Channel::Outputs::SourceGroup. */
  sourceGroup: string;
  /** The streaming protocol for this package configuration. Supported values are HLS and DASH. */
  type: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpPackageConfigurationSchema: Schema<HttpPackageConfiguration> =
  s.object<HttpPackageConfiguration>(
    {
      path: s.string(),
      sourceGroup: s.string(),
      type: typeSchema,
      _keysMap: {
        path: "Path",
        sourceGroup: "SourceGroup",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
