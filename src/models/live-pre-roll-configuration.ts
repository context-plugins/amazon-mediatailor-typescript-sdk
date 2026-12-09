import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  preRollAdDecisionServerConfigurationSchema,
  type PreRollAdDecisionServerConfiguration,
} from "./pre-roll-ad-decision-server-configuration.js";

export type LivePreRollConfiguration = {
  /**
   * The URL for the ad decision server (ADS) for pre-roll ads. This includes the specification of
   * static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor
   * substitutes player-specific and session-specific parameters as needed when calling the ADS.
   * Alternately, for testing, you can provide a static VAST URL. The maximum length is 25,000
   * characters.
   */
  adDecisionServerUrl?: string;
  /**
   * The maximum allowed duration for the pre-roll ad avail. AWS Elemental MediaTailor won't play
   * pre-roll ads to exceed this duration, regardless of the total duration of ads that the ADS
   * returns.
   */
  maxDurationSeconds?: number;
  adDecisionServerConfiguration?: PreRollAdDecisionServerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const livePreRollConfigurationSchema: Schema<LivePreRollConfiguration> =
  s.object<LivePreRollConfiguration>(
    {
      adDecisionServerUrl: s.optional(s.string()),
      maxDurationSeconds: s.optional(s.int()),
      adDecisionServerConfiguration: s.optional(s.lazy(() => preRollAdDecisionServerConfigurationSchema)),
      _keysMap: {
        adDecisionServerUrl: "AdDecisionServerUrl",
        maxDurationSeconds: "MaxDurationSeconds",
        adDecisionServerConfiguration: "AdDecisionServerConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
