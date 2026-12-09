import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Alerts } from "./resources/alerts.js";
import { ChannelApi } from "./resources/channel-api.js";
import { Channels } from "./resources/channels.js";
import { ConfigureLogs } from "./resources/configure-logs.js";
import { FunctionApi } from "./resources/function-api.js";
import { PlaybackConfigurationApi } from "./resources/playback-configuration-api.js";
import { PlaybackConfigurations } from "./resources/playback-configurations.js";
import { PrefetchScheduleApi } from "./resources/prefetch-schedule-api.js";
import { SourceLocationApi } from "./resources/source-location-api.js";
import { SourceLocations } from "./resources/source-locations.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS MediaTailor. 1 operation(s).
 */
export class AmazonMediatailorClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #alerts?: Alerts;
  #channelApi?: ChannelApi;
  #channels?: Channels;
  #configureLogs?: ConfigureLogs;
  #functionApi?: FunctionApi;
  #playbackConfigurationApi?: PlaybackConfigurationApi;
  #playbackConfigurations?: PlaybackConfigurations;
  #prefetchScheduleApi?: PrefetchScheduleApi;
  #sourceLocationApi?: SourceLocationApi;
  #sourceLocations?: SourceLocations;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_MEDIATAILOR_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonMediatailorClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get alerts(): Alerts {
    return (this.#alerts ??= new Alerts(this.#rawClient, this.#servers, this.#auth));
  }

  get channelApi(): ChannelApi {
    return (this.#channelApi ??= new ChannelApi(this.#rawClient, this.#servers, this.#auth));
  }

  get channels(): Channels {
    return (this.#channels ??= new Channels(this.#rawClient, this.#servers, this.#auth));
  }

  get configureLogs(): ConfigureLogs {
    return (this.#configureLogs ??= new ConfigureLogs(this.#rawClient, this.#servers, this.#auth));
  }

  get functionApi(): FunctionApi {
    return (this.#functionApi ??= new FunctionApi(this.#rawClient, this.#servers, this.#auth));
  }

  get playbackConfigurationApi(): PlaybackConfigurationApi {
    return (this.#playbackConfigurationApi ??= new PlaybackConfigurationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get playbackConfigurations(): PlaybackConfigurations {
    return (this.#playbackConfigurations ??= new PlaybackConfigurations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get prefetchScheduleApi(): PrefetchScheduleApi {
    return (this.#prefetchScheduleApi ??= new PrefetchScheduleApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get sourceLocationApi(): SourceLocationApi {
    return (this.#sourceLocationApi ??= new SourceLocationApi(this.#rawClient, this.#servers, this.#auth));
  }

  get sourceLocations(): SourceLocations {
    return (this.#sourceLocations ??= new SourceLocations(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
