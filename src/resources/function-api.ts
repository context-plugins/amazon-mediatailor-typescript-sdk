import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { functionRequestSchema, type FunctionRequest } from "../models/function-request.js";
import { getFunctionResponseSchema, type GetFunctionResponse } from "../models/get-function-response.js";
import {
  listFunctionsResponseSchema,
  type ListFunctionsResponse,
} from "../models/list-functions-response.js";
import { putFunctionResponseSchema, type PutFunctionResponse } from "../models/put-function-response.js";
import type { Servers } from "../servers.js";

export class FunctionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Function
   *
   * @remarks
   * Deletes a function. MediaTailor prevents deletion of a function that is still referenced by a
   * playback configuration or by another function. Remove all references before deleting. For more
   * information about functions, see Working with functions in the MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteFunction(
    request: FunctionApi.DeleteFunctionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/function/{FunctionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FunctionId", value: request.functionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Function
   *
   * @remarks
   * Retrieves the configuration and metadata for a function. For more information about functions,
   * see Working with functions in the MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFunction(
    request: FunctionApi.GetFunctionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetFunctionResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/function/{FunctionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FunctionId", value: request.functionId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFunctionResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Functions
   *
   * @remarks
   * Retrieves all functions associated with your AWS account in the current Region. For more
   * information about functions, see Working with functions in the MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFunctions(
    request: FunctionApi.ListFunctionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListFunctionsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/functions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFunctionsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Put Function
   *
   * @remarks
   * Creates or updates a function. A function defines reusable logic that MediaTailor executes at
   * lifecycle hooks during ad insertion. For more information about functions, see Working with
   * functions in the MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putFunction(
    request: FunctionApi.PutFunctionRequest,
    options?: RequestOptions,
  ): ApiPromise<PutFunctionResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/function/{FunctionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FunctionId", value: request.functionId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => functionRequestSchema)) },
      },
      {
        success: { kind: "json", schema: putFunctionResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace FunctionApi {
  export type DeleteFunctionRequest = {
    /** The identifier of the function to delete. */
    functionId: string;
  };

  export type GetFunctionRequest = {
    /** The identifier of the function. */
    functionId: string;
  };

  export type ListFunctionsRequest = {
    /**
     * The maximum number of functions that you want MediaTailor to return in response to the
     * current request. If there are more than MaxResults functions, use the value of NextToken in
     * the response to get the next page of results. The default value is 100. MediaTailor uses
     * token-based pagination, which means that a response might contain fewer than MaxResults
     * items, including 0 items, even when more results are available. To retrieve all results, you
     * must continue making requests using the NextToken value from each response until the response
     * no longer includes a NextToken value.
     */
    maxResults?: number;
    /**
     * Pagination token returned by the list request when results exceed the maximum allowed. Use
     * the token to fetch the next page of results. For the first ListFunctions request, omit this
     * value. For subsequent requests, get the value of NextToken from the previous response and
     * specify that value for NextToken in the request. Continue making requests until the response
     * no longer includes a NextToken value, which indicates that all results have been retrieved.
     */
    nextToken?: string;
  };

  export type PutFunctionRequest = {
    /** The identifier of the function. The identifier must be unique within your account. */
    functionId: string;
    body?: FunctionRequest;
  };
}
