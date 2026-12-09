import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DefaultSegmentDeliveryConfiguration = {
  /**
   * The hostname of the server that will be used to serve segments. This string must include the
   * protocol, such as https://.
   */
  baseUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultSegmentDeliveryConfigurationSchema: Schema<DefaultSegmentDeliveryConfiguration> =
  s.object<DefaultSegmentDeliveryConfiguration>(
    {
      baseUrl: s.optional(s.string()),
      _keysMap: {
        baseUrl: "BaseUrl",
      },
    },
    { additionalProperties: s.json() },
  );
