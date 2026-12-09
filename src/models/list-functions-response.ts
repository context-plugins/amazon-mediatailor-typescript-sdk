import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { functionSchema, type Function } from "./function.js";

export type ListFunctionsResponse = {
  /** A list of functions associated with your account in the current Region. */
  items?: Function[];
  /**
   * Pagination token returned by the list request when results exceed the maximum allowed. Use the
   * token to fetch the next page of results. For the first ListFunctions request, omit this value.
   * For subsequent requests, get the value of NextToken from the previous response and specify that
   * value for NextToken in the request. Continue making requests until the response no longer
   * includes a NextToken value, which indicates that all results have been retrieved.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFunctionsResponseSchema: Schema<ListFunctionsResponse> = s.object<ListFunctionsResponse>(
  {
    items: s.optional(s.array(s.lazy(() => functionSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
