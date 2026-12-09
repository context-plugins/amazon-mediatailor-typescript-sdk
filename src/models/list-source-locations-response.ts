import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceLocationSchema, type SourceLocation } from "./source-location.js";

export type ListSourceLocationsResponse = {
  /** A list of source locations. */
  items?: SourceLocation[];
  /**
   * Pagination token returned by the list request when results exceed the maximum allowed. Use the
   * token to fetch the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSourceLocationsResponseSchema: Schema<ListSourceLocationsResponse> =
  s.object<ListSourceLocationsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => sourceLocationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
