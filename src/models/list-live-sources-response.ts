import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { liveSourceSchema, type LiveSource } from "./live-source.js";

export type ListLiveSourcesResponse = {
  /** Lists the live sources. */
  items?: LiveSource[];
  /**
   * Pagination token returned by the list request when results exceed the maximum allowed. Use the
   * token to fetch the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLiveSourcesResponseSchema: Schema<ListLiveSourcesResponse> =
  s.object<ListLiveSourcesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => liveSourceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
