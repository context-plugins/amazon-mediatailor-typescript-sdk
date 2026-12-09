import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpConfiguration = {
  /**
   * The base URL for the source location host server. This string must include the protocol, such
   * as https://.
   */
  baseUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpConfigurationSchema: Schema<HttpConfiguration> = s.object<HttpConfiguration>(
  {
    baseUrl: s.string(),
    _keysMap: {
      baseUrl: "BaseUrl",
    },
  },
  { additionalProperties: s.json() },
);
