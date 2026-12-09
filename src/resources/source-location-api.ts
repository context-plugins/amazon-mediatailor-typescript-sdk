import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createLiveSourceResponseSchema,
  type CreateLiveSourceResponse,
} from "../models/create-live-source-response.js";
import {
  createSourceLocationResponseSchema,
  type CreateSourceLocationResponse,
} from "../models/create-source-location-response.js";
import {
  createVodSourceResponseSchema,
  type CreateVodSourceResponse,
} from "../models/create-vod-source-response.js";
import {
  describeLiveSourceResponseSchema,
  type DescribeLiveSourceResponse,
} from "../models/describe-live-source-response.js";
import {
  describeSourceLocationResponseSchema,
  type DescribeSourceLocationResponse,
} from "../models/describe-source-location-response.js";
import {
  describeVodSourceResponseSchema,
  type DescribeVodSourceResponse,
} from "../models/describe-vod-source-response.js";
import {
  listLiveSourcesResponseSchema,
  type ListLiveSourcesResponse,
} from "../models/list-live-sources-response.js";
import {
  listSourceLocationsResponseSchema,
  type ListSourceLocationsResponse,
} from "../models/list-source-locations-response.js";
import {
  listVodSourcesResponseSchema,
  type ListVodSourcesResponse,
} from "../models/list-vod-sources-response.js";
import {
  sourceLocationLiveSourceRequestUpdateLiveSourceSchema,
  type SourceLocationLiveSourceRequestUpdateLiveSource,
} from "../models/source-location-live-source-request-update-live-source.js";
import {
  sourceLocationLiveSourceRequestSchema,
  type SourceLocationLiveSourceRequest,
} from "../models/source-location-live-source-request.js";
import {
  sourceLocationRequestUpdateSourceLocationSchema,
  type SourceLocationRequestUpdateSourceLocation,
} from "../models/source-location-request-update-source-location.js";
import {
  sourceLocationRequestSchema,
  type SourceLocationRequest,
} from "../models/source-location-request.js";
import {
  sourceLocationVodSourceRequestUpdateVodSourceSchema,
  type SourceLocationVodSourceRequestUpdateVodSource,
} from "../models/source-location-vod-source-request-update-vod-source.js";
import {
  sourceLocationVodSourceRequestSchema,
  type SourceLocationVodSourceRequest,
} from "../models/source-location-vod-source-request.js";
import {
  updateLiveSourceResponseSchema,
  type UpdateLiveSourceResponse,
} from "../models/update-live-source-response.js";
import {
  updateSourceLocationResponseSchema,
  type UpdateSourceLocationResponse,
} from "../models/update-source-location-response.js";
import {
  updateVodSourceResponseSchema,
  type UpdateVodSourceResponse,
} from "../models/update-vod-source-response.js";
import type { Servers } from "../servers.js";

export class SourceLocationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Live Source
   *
   * @remarks
   * The live source configuration.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLiveSource(
    request: SourceLocationApi.CreateLiveSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateLiveSourceResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "LiveSourceName", value: request.liveSourceName, schema: s.string() },
          { name: "SourceLocationName", value: request.sourceLocationName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sourceLocationLiveSourceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createLiveSourceResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Source Location
   *
   * @remarks
   * Creates a source location. A source location is a container for sources. For more information
   * about source locations, see Working with source locations in the MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSourceLocation(
    request: SourceLocationApi.CreateSourceLocationRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSourceLocationResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sourceLocation/{SourceLocationName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SourceLocationName", value: request.sourceLocationName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sourceLocationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSourceLocationResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Create Vod Source
   *
   * @remarks
   * The VOD source configuration parameters.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createVodSource(
    request: SourceLocationApi.CreateVodSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateVodSourceResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SourceLocationName", value: request.sourceLocationName, schema: s.string() },
          { name: "VodSourceName", value: request.vodSourceName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sourceLocationVodSourceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createVodSourceResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete Live Source
   *
   * @remarks
   * The live source to delete.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLiveSource(
    request: SourceLocationApi.DeleteLiveSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "LiveSourceName", value: request.liveSourceName, schema: s.string() },
          { name: "SourceLocationName", value: request.sourceLocationName, schema: s.string() },
        ],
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
   * Delete Source Location
   *
   * @remarks
   * Deletes a source location. A source location is a container for sources. For more information
   * about source locations, see Working with source locations in the MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSourceLocation(
    request: SourceLocationApi.DeleteSourceLocationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/sourceLocation/{SourceLocationName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SourceLocationName", value: request.sourceLocationName, schema: s.string() }],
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
   * Delete Vod Source
   *
   * @remarks
   * The video on demand (VOD) source to delete.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteVodSource(
    request: SourceLocationApi.DeleteVodSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SourceLocationName", value: request.sourceLocationName, schema: s.string() },
          { name: "VodSourceName", value: request.vodSourceName, schema: s.string() },
        ],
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
   * Describe Live Source
   *
   * @remarks
   * The live source to describe.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeLiveSource(
    request: SourceLocationApi.DescribeLiveSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeLiveSourceResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "LiveSourceName", value: request.liveSourceName, schema: s.string() },
          { name: "SourceLocationName", value: request.sourceLocationName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeLiveSourceResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Source Location
   *
   * @remarks
   * Describes a source location. A source location is a container for sources. For more information
   * about source locations, see Working with source locations in the MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeSourceLocation(
    request: SourceLocationApi.DescribeSourceLocationRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeSourceLocationResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sourceLocation/{SourceLocationName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SourceLocationName", value: request.sourceLocationName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeSourceLocationResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Vod Source
   *
   * @remarks
   * Provides details about a specific video on demand (VOD) source in a specific source location.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeVodSource(
    request: SourceLocationApi.DescribeVodSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeVodSourceResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SourceLocationName", value: request.sourceLocationName, schema: s.string() },
          { name: "VodSourceName", value: request.vodSourceName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeVodSourceResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Live Sources
   *
   * @remarks
   * Lists the live sources contained in a source location. A source represents a piece of content.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLiveSources(
    request: SourceLocationApi.ListLiveSourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListLiveSourcesResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sourceLocation/{SourceLocationName}/liveSources"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SourceLocationName", value: request.sourceLocationName, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listLiveSourcesResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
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
  listSourceLocations(
    request: SourceLocationApi.ListSourceLocationsRequest = {},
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

  /**
   * List Vod Sources
   *
   * @remarks
   * Lists the VOD sources contained in a source location. A source represents a piece of content.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVodSources(
    request: SourceLocationApi.ListVodSourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListVodSourcesResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sourceLocation/{SourceLocationName}/vodSources"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SourceLocationName", value: request.sourceLocationName, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listVodSourcesResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update Live Source
   *
   * @remarks
   * Updates a live source's configuration.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLiveSource(
    request: SourceLocationApi.UpdateLiveSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateLiveSourceResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "LiveSourceName", value: request.liveSourceName, schema: s.string() },
          { name: "SourceLocationName", value: request.sourceLocationName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sourceLocationLiveSourceRequestUpdateLiveSourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateLiveSourceResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update Source Location
   *
   * @remarks
   * Updates a source location. A source location is a container for sources. For more information
   * about source locations, see Working with source locations in the MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateSourceLocation(
    request: SourceLocationApi.UpdateSourceLocationRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSourceLocationResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/sourceLocation/{SourceLocationName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SourceLocationName", value: request.sourceLocationName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sourceLocationRequestUpdateSourceLocationSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSourceLocationResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update Vod Source
   *
   * @remarks
   * Updates a VOD source's configuration.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateVodSource(
    request: SourceLocationApi.UpdateVodSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateVodSourceResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SourceLocationName", value: request.sourceLocationName, schema: s.string() },
          { name: "VodSourceName", value: request.vodSourceName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sourceLocationVodSourceRequestUpdateVodSourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateVodSourceResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace SourceLocationApi {
  export type CreateLiveSourceRequest = {
    /** The name of the live source. */
    liveSourceName: string;
    /** The name of the source location. */
    sourceLocationName: string;
    body?: SourceLocationLiveSourceRequest;
  };

  export type CreateSourceLocationRequest = {
    /** The name associated with the source location. */
    sourceLocationName: string;
    body?: SourceLocationRequest;
  };

  export type CreateVodSourceRequest = {
    /** The name of the source location for this VOD source. */
    sourceLocationName: string;
    /** The name associated with the VOD source.&gt; */
    vodSourceName: string;
    body?: SourceLocationVodSourceRequest;
  };

  export type DeleteLiveSourceRequest = {
    /** The name of the live source. */
    liveSourceName: string;
    /** The name of the source location associated with this Live Source. */
    sourceLocationName: string;
  };

  export type DeleteSourceLocationRequest = {
    /** The name of the source location. */
    sourceLocationName: string;
  };

  export type DeleteVodSourceRequest = {
    /** The name of the source location associated with this VOD Source. */
    sourceLocationName: string;
    /** The name of the VOD source. */
    vodSourceName: string;
  };

  export type DescribeLiveSourceRequest = {
    /** The name of the live source. */
    liveSourceName: string;
    /** The name of the source location associated with this Live Source. */
    sourceLocationName: string;
  };

  export type DescribeSourceLocationRequest = {
    /** The name of the source location. */
    sourceLocationName: string;
  };

  export type DescribeVodSourceRequest = {
    /** The name of the source location associated with this VOD Source. */
    sourceLocationName: string;
    /** The name of the VOD Source. */
    vodSourceName: string;
  };

  export type ListLiveSourcesRequest = {
    /** The name of the source location associated with this Live Sources list. */
    sourceLocationName: string;
    /**
     * The maximum number of live sources that you want MediaTailor to return in response to the
     * current request. If there are more than MaxResults live sources, use the value of NextToken
     * in the response to get the next page of results. The default value is 100. MediaTailor uses
     * DynamoDB-based pagination, which means that a response might contain fewer than MaxResults
     * items, including 0 items, even when more results are available. To retrieve all results, you
     * must continue making requests using the NextToken value from each response until the response
     * no longer includes a NextToken value.
     */
    maxResults?: number;
    /**
     * Pagination token returned by the list request when results exceed the maximum allowed. Use
     * the token to fetch the next page of results. For the first ListLiveSources request, omit this
     * value. For subsequent requests, get the value of NextToken from the previous response and
     * specify that value for NextToken in the request. Continue making requests until the response
     * no longer includes a NextToken value, which indicates that all results have been retrieved.
     */
    nextToken?: string;
  };

  export type ListSourceLocationsRequest = {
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

  export type ListVodSourcesRequest = {
    /** The name of the source location associated with this VOD Source list. */
    sourceLocationName: string;
    /**
     * The maximum number of VOD sources that you want MediaTailor to return in response to the
     * current request. If there are more than MaxResults VOD sources, use the value of NextToken in
     * the response to get the next page of results. The default value is 100. MediaTailor uses
     * DynamoDB-based pagination, which means that a response might contain fewer than MaxResults
     * items, including 0 items, even when more results are available. To retrieve all results, you
     * must continue making requests using the NextToken value from each response until the response
     * no longer includes a NextToken value.
     */
    maxResults?: number;
    /**
     * Pagination token returned by the list request when results exceed the maximum allowed. Use
     * the token to fetch the next page of results. For the first ListVodSources request, omit this
     * value. For subsequent requests, get the value of NextToken from the previous response and
     * specify that value for NextToken in the request. Continue making requests until the response
     * no longer includes a NextToken value, which indicates that all results have been retrieved.
     */
    nextToken?: string;
  };

  export type UpdateLiveSourceRequest = {
    /** The name of the live source. */
    liveSourceName: string;
    /** The name of the source location associated with this Live Source. */
    sourceLocationName: string;
    body?: SourceLocationLiveSourceRequestUpdateLiveSource;
  };

  export type UpdateSourceLocationRequest = {
    /** The name of the source location. */
    sourceLocationName: string;
    body?: SourceLocationRequestUpdateSourceLocation;
  };

  export type UpdateVodSourceRequest = {
    /** The name of the source location associated with this VOD Source. */
    sourceLocationName: string;
    /** The name of the VOD source. */
    vodSourceName: string;
    body?: SourceLocationVodSourceRequestUpdateVodSource;
  };
}
