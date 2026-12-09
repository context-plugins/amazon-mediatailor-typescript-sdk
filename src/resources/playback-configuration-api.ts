import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  getPlaybackConfigurationResponseSchema,
  type GetPlaybackConfigurationResponse,
} from "../models/get-playback-configuration-response.js";
import {
  listPlaybackConfigurationsResponseSchema,
  type ListPlaybackConfigurationsResponse,
} from "../models/list-playback-configurations-response.js";
import {
  playbackConfigurationRequestSchema,
  type PlaybackConfigurationRequest,
} from "../models/playback-configuration-request.js";
import {
  putPlaybackConfigurationResponseSchema,
  type PutPlaybackConfigurationResponse,
} from "../models/put-playback-configuration-response.js";
import type { Servers } from "../servers.js";

export class PlaybackConfigurationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Playback Configuration
   *
   * @remarks
   * Deletes a playback configuration. For information about MediaTailor configurations, see Working
   * with configurations in AWS Elemental MediaTailor.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePlaybackConfiguration(
    request: PlaybackConfigurationApi.DeletePlaybackConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/playbackConfiguration/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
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
   * Get Playback Configuration
   *
   * @remarks
   * Retrieves a playback configuration. For information about MediaTailor configurations, see
   * Working with configurations in AWS Elemental MediaTailor.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPlaybackConfiguration(
    request: PlaybackConfigurationApi.GetPlaybackConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPlaybackConfigurationResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/playbackConfiguration/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPlaybackConfigurationResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Playback Configurations
   *
   * @remarks
   * Retrieves existing playback configurations. For information about MediaTailor configurations,
   * see Working with Configurations in AWS Elemental MediaTailor.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPlaybackConfigurations(
    request: PlaybackConfigurationApi.ListPlaybackConfigurationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListPlaybackConfigurationsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/playbackConfigurations"),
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
        success: { kind: "json", schema: listPlaybackConfigurationsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Put Playback Configuration
   *
   * @remarks
   * Creates a playback configuration. For information about MediaTailor configurations, see Working
   * with configurations in AWS Elemental MediaTailor.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putPlaybackConfiguration(
    request: PlaybackConfigurationApi.PutPlaybackConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PutPlaybackConfigurationResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/playbackConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => playbackConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putPlaybackConfigurationResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace PlaybackConfigurationApi {
  export type DeletePlaybackConfigurationRequest = {
    /** The name of the playback configuration. */
    name: string;
  };

  export type GetPlaybackConfigurationRequest = {
    /** The identifier for the playback configuration. */
    name: string;
  };

  export type ListPlaybackConfigurationsRequest = {
    /**
     * The maximum number of playback configurations that you want MediaTailor to return in response
     * to the current request. If there are more than MaxResults playback configurations, use the
     * value of NextToken in the response to get the next page of results. The default value is 100.
     * MediaTailor uses DynamoDB-based pagination, which means that a response might contain fewer
     * than MaxResults items, including 0 items, even when more results are available. To retrieve
     * all results, you must continue making requests using the NextToken value from each response
     * until the response no longer includes a NextT
     */
    maxResults?: number;
    /**
     * Pagination token returned by the list request when results exceed the maximum allowed. Use
     * the token to fetch the next page of results. For the first ListPlaybackConfigurations
     * request, omit this value. For subsequent requests, get the value of NextToken from the
     * previous response and specify that value for NextToken in the request. Continue making
     * requests until the response no longer includes a NextToken value, which indicates that all
     * results have been retrieved.
     */
    nextToken?: string;
  };

  export type PutPlaybackConfigurationRequest = {
    body?: PlaybackConfigurationRequest;
  };
}
