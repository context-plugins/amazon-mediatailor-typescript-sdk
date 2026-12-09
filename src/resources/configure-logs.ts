import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  configureLogsChannelRequestSchema,
  type ConfigureLogsChannelRequest,
} from "../models/configure-logs-channel-request.js";
import {
  configureLogsForChannelResponseSchema,
  type ConfigureLogsForChannelResponse,
} from "../models/configure-logs-for-channel-response.js";
import {
  configureLogsForPlaybackConfigurationResponseSchema,
  type ConfigureLogsForPlaybackConfigurationResponse,
} from "../models/configure-logs-for-playback-configuration-response.js";
import {
  configureLogsPlaybackConfigurationRequestSchema,
  type ConfigureLogsPlaybackConfigurationRequest,
} from "../models/configure-logs-playback-configuration-request.js";
import type { Servers } from "../servers.js";

export class ConfigureLogs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Configure Logs For Channel
   *
   * @remarks
   * Configures Amazon CloudWatch log settings for a channel.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  configureLogsForChannel(
    request: ConfigureLogs.ConfigureLogsForChannelRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ConfigureLogsForChannelResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/configureLogs/channel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => configureLogsChannelRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: configureLogsForChannelResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Configure Logs For Playback Configuration
   *
   * @remarks
   * Defines where AWS Elemental MediaTailor sends logs for the playback configuration.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonMediatailorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  configureLogsForPlaybackConfiguration(
    request: ConfigureLogs.ConfigureLogsForPlaybackConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ConfigureLogsForPlaybackConfigurationResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/configureLogs/playbackConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => configureLogsPlaybackConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: configureLogsForPlaybackConfigurationResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace ConfigureLogs {
  export type ConfigureLogsForChannelRequest = {
    body?: ConfigureLogsChannelRequest;
  };

  export type ConfigureLogsForPlaybackConfigurationRequest = {
    body?: ConfigureLogsPlaybackConfigurationRequest;
  };
}
