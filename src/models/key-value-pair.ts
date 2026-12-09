import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KeyValuePair = {
  /**
   * For SCTE35_ENHANCED output, defines a key. MediaTailor takes this key, and its associated
   * value, and generates the key/value pair within the EXT-X-ASSETtag. If you specify a key, you
   * must also specify a corresponding value.
   */
  key: string;
  /**
   * For SCTE35_ENHANCED output, defines a value. MediaTailor; takes this value, and its associated
   * key, and generates the key/value pair within the EXT-X-ASSETtag. If you specify a value, you
   * must also specify a corresponding key.
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyValuePairSchema: Schema<KeyValuePair> = s.object<KeyValuePair>(
  {
    key: s.string(),
    value: s.string(),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
