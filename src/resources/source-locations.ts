import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import {
  listSourceLocationsResponseSchema,
  type ListSourceLocationsResponse,
} from "../models/list-source-locations-response.js";
import type { Servers } from "../servers.js";

export class SourceLocations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Source Locations
   *
   * @remarks
   * Lists the source locations for a channel. A source location defines the host server URL, and
   * contains a list of sources.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSourceLocations2(
    request: SourceLocations.ListSourceLocations2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListSourceLocationsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sourceLocations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSourceLocationsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace SourceLocations {
  export type ListSourceLocations2Request = {
    /**
     * The maximum number of source locations that you want MediaTailor to return in response to the
     * current request. If there are more than MaxResults source locations, use the value of
     * NextToken in the response to get the next page of results. The default value is 100.
     * MediaTailor uses DynamoDB-based pagination, which means that a response might contain fewer
     * than MaxResults items, including 0 items, even when more results are available. To retrieve
     * all results, you must continue making requests using the NextToken value from each response
     * until the response no longer includes a NextToken value.
     */
    maxResults?: number;
    /**
     * Pagination token returned by the list request when results exceed the maximum allowed. Use
     * the token to fetch the next page of results. For the first ListSourceLocations request, omit
     * this value. For subsequent requests, get the value of NextToken from the previous response
     * and specify that value for NextToken in the request. Continue making requests until the
     * response no longer includes a NextToken value, which indicates that all results have been
     * retrieved.
     */
    nextToken?: string;
  };
}
