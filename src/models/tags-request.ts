import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagsRequest = {
  /**
   * The tags to assign to the resource. Tags are key-value pairs that you can associate with Amazon
   * resources to help with organization, access control, and cost tracking. For more information,
   * see Tagging AWS Elemental MediaTailor Resources.
   */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsRequestSchema: Schema<TagsRequest> = s.object<TagsRequest>(
  {
    tags: s.record(s.string(), s.string()),
    _keysMap: {
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
