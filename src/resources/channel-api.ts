import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { channelPolicyRequestSchema, type ChannelPolicyRequest } from "../models/channel-policy-request.js";
import {
  channelProgramRequestUpdateProgramSchema,
  type ChannelProgramRequestUpdateProgram,
} from "../models/channel-program-request-update-program.js";
import {
  channelProgramRequestSchema,
  type ChannelProgramRequest,
} from "../models/channel-program-request.js";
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
  createProgramResponseSchema,
  type CreateProgramResponse,
} from "../models/create-program-response.js";
import {
  describeChannelResponseSchema,
  type DescribeChannelResponse,
} from "../models/describe-channel-response.js";
import {
  describeProgramResponseSchema,
  type DescribeProgramResponse,
} from "../models/describe-program-response.js";
import {
  getChannelPolicyResponseSchema,
  type GetChannelPolicyResponse,
} from "../models/get-channel-policy-response.js";
import {
  getChannelScheduleResponseSchema,
  type GetChannelScheduleResponse,
} from "../models/get-channel-schedule-response.js";
import {
  updateChannelResponseSchema,
  type UpdateChannelResponse,
} from "../models/update-channel-response.js";
import {
  updateProgramResponseSchema,
  type UpdateProgramResponse,
} from "../models/update-program-response.js";
import type { Servers } from "../servers.js";

export class ChannelApi {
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
  createChannel(
    request: ChannelApi.CreateChannelRequest,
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
   * Create Program
   *
   * @remarks
   * Creates a program within a channel. For information about programs, see Working with programs
   * in the MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createProgram(
    request: ChannelApi.CreateProgramRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateProgramResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/channel/{ChannelName}/program/{ProgramName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ChannelName", value: request.channelName, schema: s.string() },
          { name: "ProgramName", value: request.programName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => channelProgramRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createProgramResponseSchema },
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
  deleteChannel(
    request: ChannelApi.DeleteChannelRequest,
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
   * Delete Channel Policy
   *
   * @remarks
   * The channel policy to delete.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteChannelPolicy(
    request: ChannelApi.DeleteChannelPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/channel/{ChannelName}/policy"),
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
   * Delete Program
   *
   * @remarks
   * Deletes a program within a channel. For information about programs, see Working with programs
   * in the MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteProgram(
    request: ChannelApi.DeleteProgramRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/channel/{ChannelName}/program/{ProgramName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ChannelName", value: request.channelName, schema: s.string() },
          { name: "ProgramName", value: request.programName, schema: s.string() },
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
  describeChannel(
    request: ChannelApi.DescribeChannelRequest,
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
   * Describe Program
   *
   * @remarks
   * Describes a program within a channel. For information about programs, see Working with programs
   * in the MediaTailor User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeProgram(
    request: ChannelApi.DescribeProgramRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeProgramResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/channel/{ChannelName}/program/{ProgramName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ChannelName", value: request.channelName, schema: s.string() },
          { name: "ProgramName", value: request.programName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeProgramResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Channel Policy
   *
   * @remarks
   * Returns the channel's IAM policy. IAM policies are used to control access to your channel.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getChannelPolicy(
    request: ChannelApi.GetChannelPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<GetChannelPolicyResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/channel/{ChannelName}/policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelName", value: request.channelName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getChannelPolicyResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Channel Schedule
   *
   * @remarks
   * Retrieves information about your channel's schedule.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getChannelSchedule(
    request: ChannelApi.GetChannelScheduleRequest,
    options?: RequestOptions,
  ): ApiPromise<GetChannelScheduleResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/channel/{ChannelName}/schedule"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelName", value: request.channelName, schema: s.string() }],
        query: [
          { name: "durationMinutes", value: request.durationMinutes, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "audience", value: request.audience, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getChannelScheduleResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Put Channel Policy
   *
   * @remarks
   * Creates an IAM policy for the channel. IAM policies are used to control access to your channel.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putChannelPolicy(
    request: ChannelApi.PutChannelPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/channel/{ChannelName}/policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ChannelName", value: request.channelName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => channelPolicyRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Start Channel
   *
   * @remarks
   * Starts a channel. For information about MediaTailor channels, see Working with channels in the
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
  startChannel(
    request: ChannelApi.StartChannelRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/channel/{ChannelName}/start"),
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
   * Stop Channel
   *
   * @remarks
   * Stops a channel. For information about MediaTailor channels, see Working with channels in the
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
  stopChannel(
    request: ChannelApi.StopChannelRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/channel/{ChannelName}/stop"),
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
  updateChannel(
    request: ChannelApi.UpdateChannelRequest,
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

  /**
   * Update Program
   *
   * @remarks
   * Updates a program within a channel.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProgram(
    request: ChannelApi.UpdateProgramRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateProgramResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/channel/{ChannelName}/program/{ProgramName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "ChannelName", value: request.channelName, schema: s.string() },
          { name: "ProgramName", value: request.programName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => channelProgramRequestUpdateProgramSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateProgramResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace ChannelApi {
  export type CreateChannelRequest = {
    /** The name of the channel. */
    channelName: string;
    body?: ChannelRequest;
  };

  export type CreateProgramRequest = {
    /** The name of the channel for this Program. */
    channelName: string;
    /** The name of the Program. */
    programName: string;
    body?: ChannelProgramRequest;
  };

  export type DeleteChannelRequest = {
    /** The name of the channel. */
    channelName: string;
  };

  export type DeleteChannelPolicyRequest = {
    /** The name of the channel associated with this channel policy. */
    channelName: string;
  };

  export type DeleteProgramRequest = {
    /** The name of the channel. */
    channelName: string;
    /** The name of the program. */
    programName: string;
  };

  export type DescribeChannelRequest = {
    /** The name of the channel. */
    channelName: string;
  };

  export type DescribeProgramRequest = {
    /** The name of the channel associated with this Program. */
    channelName: string;
    /** The name of the program. */
    programName: string;
  };

  export type GetChannelPolicyRequest = {
    /** The name of the channel associated with this Channel Policy. */
    channelName: string;
  };

  export type GetChannelScheduleRequest = {
    /** The name of the channel associated with this Channel Schedule. */
    channelName: string;
    /** The duration in minutes of the channel schedule. */
    durationMinutes?: string;
    /**
     * The maximum number of channel schedules that you want MediaTailor to return in response to
     * the current request. If there are more than MaxResults channel schedules, use the value of
     * NextToken in the response to get the next page of results.
     */
    maxResults?: number;
    /**
     * (Optional) If the playback configuration has more than MaxResults channel schedules, use
     * NextToken to get the second and subsequent pages of results. For the first
     * GetChannelScheduleRequest request, omit this value. For the second and subsequent requests,
     * get the value of NextToken from the previous response and specify that value for NextToken in
     * the request. If the previous response didn't include a NextToken element, there are no more
     * channel schedules to get.
     */
    nextToken?: string;
    /** The single audience for GetChannelScheduleRequest. */
    audience?: string;
  };

  export type PutChannelPolicyRequest = {
    /** The channel name associated with this Channel Policy. */
    channelName: string;
    body?: ChannelPolicyRequest;
  };

  export type StartChannelRequest = {
    /** The name of the channel. */
    channelName: string;
  };

  export type StopChannelRequest = {
    /** The name of the channel. */
    channelName: string;
  };

  export type UpdateChannelRequest = {
    /** The name of the channel. */
    channelName: string;
    body?: ChannelRequestUpdateChannel;
  };

  export type UpdateProgramRequest = {
    /** The name of the channel for this Program. */
    channelName: string;
    /** The name of the Program. */
    programName: string;
    body?: ChannelProgramRequestUpdateProgram;
  };
}
