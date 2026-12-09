import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regionSchema, type Region } from "./region.js";

export type YieldOptimizationConfiguration = {
  /**
   * The minimum unfilled duration, in seconds, that must remain in an ad break before MediaTailor
   * requests additional ads from Amazon Publisher Services (APS). For example, if set to 6 seconds,
   * yield optimization triggers only when at least 6 seconds of unfilled time remains after the
   * primary ad server response.
   */
  minimumUnfilledDuration: number;
  /**
   * Publisher ID for an existing Amazon Publisher Services configuration. This ID must be obtained
   * by registering with APS prior to using the Yield Optimization feature. The Publisher ID
   * identifies your account in the APS system and is required for all bid requests.
   */
  publisherId: string;
  /**
   * The Amazon Publisher Services (APS) region that MediaTailor sends bid requests to. Choose the
   * region closest to your primary audience, because the selection affects both latency and the ad
   * inventory available to you. This setting applies to the entire playback configuration, not to
   * individual viewers. If you serve traffic across multiple regions, create a separate playback
   * configuration for each APS region.
   */
  region: Region;
  /**
   * The OpenRTB bid request template, in JSON, that MediaTailor sends to Amazon Publisher Services
   * (APS). The template must include an imp array with one impression specifying bidfloor, an app
   * object specifying bundle and storeurl, and a device object specifying ua and ip. Use double
   * curly braces (for example, {{player_params.user_agent}}) to insert session variables and player
   * parameters.
   */
  openRtbTemplate: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const yieldOptimizationConfigurationSchema: Schema<YieldOptimizationConfiguration> =
  s.object<YieldOptimizationConfiguration>(
    {
      minimumUnfilledDuration: s.int(),
      publisherId: s.string(),
      region: regionSchema,
      openRtbTemplate: s.string(),
      _keysMap: {
        minimumUnfilledDuration: "MinimumUnfilledDuration",
        publisherId: "PublisherId",
        region: "Region",
        openRtbTemplate: "OpenRtbTemplate",
      },
    },
    { additionalProperties: s.json() },
  );
