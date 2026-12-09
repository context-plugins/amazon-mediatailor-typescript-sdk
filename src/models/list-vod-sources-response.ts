import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vodSourceSchema, type VodSource } from "./vod-source.js";

export type ListVodSourcesResponse = {
  /** Lists the VOD sources. */
  items?: VodSource[];
  /**
   * Pagination token returned by the list request when results exceed the maximum allowed. Use the
   * token to fetch the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVodSourcesResponseSchema: Schema<ListVodSourcesResponse> = s.object<ListVodSourcesResponse>(
  {
    items: s.optional(s.array(s.lazy(() => vodSourceSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
