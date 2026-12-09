import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSchema, type Channel } from "./channel.js";

export type ListChannelsResponse = {
  /** A list of channels that are associated with this account. */
  items?: Channel[];
  /**
   * Pagination token returned by the list request when results exceed the maximum allowed. Use the
   * token to fetch the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listChannelsResponseSchema: Schema<ListChannelsResponse> = s.object<ListChannelsResponse>(
  {
    items: s.optional(s.array(s.lazy(() => channelSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
