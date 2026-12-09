import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SegmentDeliveryConfiguration = {
  /**
   * The base URL of the host or path of the segment delivery server that you're using to serve
   * segments. This is typically a content delivery network (CDN). The URL can be absolute or
   * relative. To use an absolute URL include the protocol, such as https://example.com/some/path.
   * To use a relative URL specify the relative path, such as /some/path*.
   */
  baseUrl?: string;
  /**
   * A unique identifier used to distinguish between multiple segment delivery configurations in a
   * source location.
   */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentDeliveryConfigurationSchema: Schema<SegmentDeliveryConfiguration> =
  s.object<SegmentDeliveryConfiguration>(
    {
      baseUrl: s.optional(s.string()),
      name: s.optional(s.string()),
      _keysMap: {
        baseUrl: "BaseUrl",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
