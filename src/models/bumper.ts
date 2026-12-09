import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Bumper = {
  /** The URL for the end bumper asset. */
  endUrl?: string;
  /** The URL for the start bumper asset. */
  startUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bumperSchema: Schema<Bumper> = s.object<Bumper>(
  {
    endUrl: s.optional(s.string()),
    startUrl: s.optional(s.string()),
    _keysMap: {
      endUrl: "EndUrl",
      startUrl: "StartUrl",
    },
  },
  { additionalProperties: s.json() },
);
