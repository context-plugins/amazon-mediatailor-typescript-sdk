import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createPrefetchScheduleResponseSchema,
  type CreatePrefetchScheduleResponse,
} from "../models/create-prefetch-schedule-response.js";
import {
  getPrefetchScheduleResponseSchema,
  type GetPrefetchScheduleResponse,
} from "../models/get-prefetch-schedule-response.js";
import {
  listPrefetchSchedulesResponseSchema,
  type ListPrefetchSchedulesResponse,
} from "../models/list-prefetch-schedules-response.js";
import {
  prefetchScheduleRequestListPrefetchSchedulesSchema,
  type PrefetchScheduleRequestListPrefetchSchedules,
} from "../models/prefetch-schedule-request-list-prefetch-schedules.js";
import {
  prefetchScheduleRequestSchema,
  type PrefetchScheduleRequest,
} from "../models/prefetch-schedule-request.js";
import type { Servers } from "../servers.js";

export class PrefetchScheduleApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Prefetch Schedule
   *
   * @remarks
   * Creates a prefetch schedule for a playback configuration. A prefetch schedule allows you to
   * tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more
   * information about ad prefetching, see Using ad prefetching in the MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPrefetchSchedule(
    request: PrefetchScheduleApi.CreatePrefetchScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePrefetchScheduleResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prefetchSchedule/{PlaybackConfigurationName}/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "Name", value: request.name, schema: s.string() },
          { name: "PlaybackConfigurationName", value: request.playbackConfigurationName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prefetchScheduleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPrefetchScheduleResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Delete Prefetch Schedule
   *
   * @remarks
   * Deletes a prefetch schedule for a specific playback configuration. If you call
   * DeletePrefetchSchedule on an expired prefetch schedule, MediaTailor returns an HTTP 404 status
   * code. For more information about ad prefetching, see Using ad prefetching in the MediaTailor
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePrefetchSchedule(
    request: PrefetchScheduleApi.DeletePrefetchScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/prefetchSchedule/{PlaybackConfigurationName}/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "Name", value: request.name, schema: s.string() },
          { name: "PlaybackConfigurationName", value: request.playbackConfigurationName, schema: s.string() },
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
   * Get Prefetch Schedule
   *
   * @remarks
   * Retrieves a prefetch schedule for a playback configuration. A prefetch schedule allows you to
   * tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more
   * information about ad prefetching, see Using ad prefetching in the MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPrefetchSchedule(
    request: PrefetchScheduleApi.GetPrefetchScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPrefetchScheduleResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/prefetchSchedule/{PlaybackConfigurationName}/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "Name", value: request.name, schema: s.string() },
          { name: "PlaybackConfigurationName", value: request.playbackConfigurationName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPrefetchScheduleResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Prefetch Schedules
   *
   * @remarks
   * Lists the prefetch schedules for a playback configuration.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPrefetchSchedules(
    request: PrefetchScheduleApi.ListPrefetchSchedulesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPrefetchSchedulesResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/prefetchSchedule/{PlaybackConfigurationName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "PlaybackConfigurationName", value: request.playbackConfigurationName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => prefetchScheduleRequestListPrefetchSchedulesSchema)),
        },
      },
      {
        success: { kind: "json", schema: listPrefetchSchedulesResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace PrefetchScheduleApi {
  export type CreatePrefetchScheduleRequest = {
    /** The name to assign to the schedule request. */
    name: string;
    /** The name to assign to the playback configuration. */
    playbackConfigurationName: string;
    body?: PrefetchScheduleRequest;
  };

  export type DeletePrefetchScheduleRequest = {
    /**
     * The name of the prefetch schedule. If the action is successful, the service sends back an
     * HTTP 204 response with an empty HTTP body.
     */
    name: string;
    /** The name of the playback configuration for this prefetch schedule. */
    playbackConfigurationName: string;
  };

  export type GetPrefetchScheduleRequest = {
    /**
     * The name of the prefetch schedule. The name must be unique among all prefetch schedules that
     * are associated with the specified playback configuration.
     */
    name: string;
    /**
     * Returns information about the prefetch schedule for a specific playback configuration. If you
     * call GetPrefetchSchedule on an expired prefetch schedule, MediaTailor returns an HTTP 404
     * status code.
     */
    playbackConfigurationName: string;
  };

  export type ListPrefetchSchedulesRequest = {
    /** Retrieves the prefetch schedule(s) for a specific playback configuration. */
    playbackConfigurationName: string;
    body?: PrefetchScheduleRequestListPrefetchSchedules;
  };
}
