import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpPackageConfigurationSchema,
  type HttpPackageConfiguration,
} from "./http-package-configuration.js";

export type SourceLocationVodSourceRequestUpdateVodSource = {
  /** A list of HTTP package configurations for the VOD source on this account. */
  httpPackageConfigurations: HttpPackageConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceLocationVodSourceRequestUpdateVodSourceSchema: Schema<SourceLocationVodSourceRequestUpdateVodSource> =
  s.object<SourceLocationVodSourceRequestUpdateVodSource>(
    {
      httpPackageConfigurations: s.array(s.lazy(() => httpPackageConfigurationSchema)),
      _keysMap: {
        httpPackageConfigurations: "HttpPackageConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
