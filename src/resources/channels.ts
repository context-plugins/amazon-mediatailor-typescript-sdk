import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  channelRequestUpdateChannelSchema,
  type ChannelRequestUpdateChannel,
} from "../models/channel-request-update-channel.js";
import { channelRequestSchema, type ChannelRequest } from "../models/channel-request.js";
import {
  createChannelResponseSchema,
  type CreateChannelResponse,
} from "../models/create-channel-response.js";
import {
  describeChannelResponseSchema,
  type DescribeChannelResponse,
} from "../models/describe-channel-response.js";
import { listChannelsResponseSchema, type ListChannelsResponse } from "../models/list-channels-response.js";
import {
  updateChannelResponseSchema,
  type UpdateChannelResponse,
} from "../models/update-channel-response.js";
import type { Servers } from "../servers.js";

export class Channels {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Channel
   *
   * @remarks
   * Creates a channel. For information about MediaTailor channels, see Working with channels in the
   * MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createChannel2(
    request: Channels.CreateChannel2Request,
    options?: RequestOptions,
  ): ApiPromise<CreateChannelResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/channel/{ChannelName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelName", value: request.channelName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => channelRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createChannelResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete Channel
   *
   * @remarks
   * Deletes a channel. For information about MediaTailor channels, see Working with channels in the
   * MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteChannel2(
    request: Channels.DeleteChannel2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/channel/{ChannelName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelName", value: request.channelName, schema: s.string() }],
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
   * Describe Channel
   *
   * @remarks
   * Describes a channel. For information about MediaTailor channels, see Working with channels in
   * the MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeChannel2(
    request: Channels.DescribeChannel2Request,
    options?: RequestOptions,
  ): ApiPromise<DescribeChannelResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/channel/{ChannelName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelName", value: request.channelName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeChannelResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Channels
   *
   * @remarks
   * Retrieves information about the channels that are associated with the current AWS account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listChannels(
    request: Channels.ListChannelsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListChannelsResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/channels"),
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
        success: { kind: "json", schema: listChannelsResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update Channel
   *
   * @remarks
   * Updates a channel. For information about MediaTailor channels, see Working with channels in the
   * MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateChannel2(
    request: Channels.UpdateChannel2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateChannelResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/channel/{ChannelName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelName", value: request.channelName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => channelRequestUpdateChannelSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateChannelResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Channels {
  export type CreateChannel2Request = {
    /** The name of the channel. */
    channelName: string;
    body?: ChannelRequest;
  };

  export type DeleteChannel2Request = {
    /** The name of the channel. */
    channelName: string;
  };

  export type DescribeChannel2Request = {
    /** The name of the channel. */
    channelName: string;
  };

  export type ListChannelsRequest = {
    /**
     * The maximum number of channels that you want MediaTailor to return in response to the current
     * request. If there are more than MaxResults channels, use the value of NextToken in the
     * response to get the next page of results. The default value is 100. MediaTailor uses
     * DynamoDB-based pagination, which means that a response might contain fewer than MaxResults
     * items, including 0 items, even when more results are available. To retrieve all results, you
     * must continue making requests using the NextToken value from each response until the response
     * no longer includes a NextToken value.
     */
    maxResults?: number;
    /**
     * Pagination token returned by the list request when results exceed the maximum allowed. Use
     * the token to fetch the next page of results. For the first ListChannels request, omit this
     * value. For subsequent requests, get the value of NextToken from the previous response and
     * specify that value for NextToken in the request. Continue making requests until the response
     * no longer includes a NextToken value, which indicates that all results have been retrieved.
     */
    nextToken?: string;
  };

  export type UpdateChannel2Request = {
    /** The name of the channel. */
    channelName: string;
    body?: ChannelRequestUpdateChannel;
  };
}
