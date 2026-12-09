import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alternateMediaSchema, type AlternateMedia } from "./alternate-media.js";

export type AudienceMedia = {
  /** The Audience defined in AudienceMedia. */
  audience?: string;
  /** The list of AlternateMedia defined in AudienceMedia. */
  alternateMedia?: AlternateMedia[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audienceMediaSchema: Schema<AudienceMedia> = s.object<AudienceMedia>(
  {
    audience: s.optional(s.string()),
    alternateMedia: s.optional(s.array(s.lazy(() => alternateMediaSchema))),
    _keysMap: {
      audience: "Audience",
      alternateMedia: "AlternateMedia",
    },
  },
  { additionalProperties: s.json() },
);
