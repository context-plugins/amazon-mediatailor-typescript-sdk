import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  httpPackageConfigurationSchema,
  type HttpPackageConfiguration,
} from "./http-package-configuration.js";

export type SourceLocationLiveSourceRequestUpdateLiveSource = {
  /** A list of HTTP package configurations for the live source on this account. */
  httpPackageConfigurations: HttpPackageConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceLocationLiveSourceRequestUpdateLiveSourceSchema: Schema<SourceLocationLiveSourceRequestUpdateLiveSource> =
  s.object<SourceLocationLiveSourceRequestUpdateLiveSource>(
    {
      httpPackageConfigurations: s.array(s.lazy(() => httpPackageConfigurationSchema)),
      _keysMap: {
        httpPackageConfigurations: "HttpPackageConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
