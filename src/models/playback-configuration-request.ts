import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  adConditioningConfigurationSchema,
  type AdConditioningConfiguration,
} from "./ad-conditioning-configuration.js";
import {
  adDecisionServerConfigurationSchema,
  type AdDecisionServerConfiguration,
} from "./ad-decision-server-configuration.js";
import {
  adsPersonalizationConcurrencySchema,
  type AdsPersonalizationConcurrency,
} from "./ads-personalization-concurrency.js";
import {
  adsPersonalizationTimeoutsSchema,
  type AdsPersonalizationTimeouts,
} from "./ads-personalization-timeouts.js";
import { availSuppressionSchema, type AvailSuppression } from "./avail-suppression.js";
import { beaconingConfigurationSchema, type BeaconingConfiguration } from "./beaconing-configuration.js";
import { bumperSchema, type Bumper } from "./bumper.js";
import { cdnConfigurationSchema, type CdnConfiguration } from "./cdn-configuration.js";
import { dashConfigurationForPutSchema, type DashConfigurationForPut } from "./dash-configuration-for-put.js";
import { insertionModeSchema, type InsertionMode } from "./insertion-mode.js";
import {
  livePreRollConfigurationSchema,
  type LivePreRollConfiguration,
} from "./live-pre-roll-configuration.js";
import { manifestProcessingRulesSchema, type ManifestProcessingRules } from "./manifest-processing-rules.js";
import {
  yieldOptimizationConfigurationSchema,
  type YieldOptimizationConfiguration,
} from "./yield-optimization-configuration.js";

export type PlaybackConfigurationRequest = {
  /**
   * The URL for the ad decision server (ADS). This includes the specification of static parameters
   * and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific
   * and session-specific parameters as needed when calling the ADS. Alternately, for testing you
   * can provide a static VAST URL. The maximum length is 25,000 characters.
   */
  adDecisionServerUrl?: string;
  availSuppression?: AvailSuppression;
  bumper?: Bumper;
  cdnConfiguration?: CdnConfiguration;
  /**
   * The player parameters and aliases used as dynamic variables during session initialization. For
   * more information, see Domain Variables.
   */
  configurationAliases?: Record<string, string>;
  dashConfiguration?: DashConfigurationForPut;
  /**
   * The setting that controls whether players can use stitched or guided ad insertion. The default,
   * STITCHED_ONLY, forces all player sessions to use stitched (server-side) ad insertion. Choosing
   * PLAYER_SELECT allows players to select either stitched or guided ad insertion at
   * session-initialization time. The default for players that do not specify an insertion mode is
   * stitched.
   */
  insertionMode?: InsertionMode;
  livePreRollConfiguration?: LivePreRollConfiguration;
  manifestProcessingRules?: ManifestProcessingRules;
  /** The identifier for the playback configuration. */
  name: string;
  /**
   * Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the
   * duration of underfilled ad time exceeds the personalization threshold, then the personalization
   * of the ad break is abandoned and the underlying content is shown. This feature applies to ad
   * replacement in live and VOD streams, rather than ad insertion, because it relies on an
   * underlying content stream. For more information about ad break behavior, including ad
   * replacement and insertion, see Ad Behavior in AWS Elemental MediaTailor.
   */
  personalizationThresholdSeconds?: number;
  /**
   * The URL for a high-quality video asset to transcode and use to fill in time that's not used by
   * ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring
   * the slate is optional for non-VPAID configurations. For VPAID, the slate is required because
   * MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must
   * be a high-quality asset that contains both audio and video.
   */
  slateAdUrl?: string;
  /**
   * The tags to assign to the playback configuration. Tags are key-value pairs that you can
   * associate with Amazon resources to help with organization, access control, and cost tracking.
   * For more information, see Tagging AWS Elemental MediaTailor Resources.
   */
  tags?: Record<string, string>;
  /**
   * The name that is used to associate this playback configuration with a custom transcode profile.
   * This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have
   * already set up custom profiles with the help of AWS Support.
   */
  transcodeProfileName?: string;
  /**
   * The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length
   * is 512 characters.
   */
  videoContentSourceUrl?: string;
  adConditioningConfiguration?: AdConditioningConfiguration;
  adDecisionServerConfiguration?: AdDecisionServerConfiguration;
  yieldOptimizationConfiguration?: YieldOptimizationConfiguration;
  /**
   * A map of lifecycle hook event names to function identifiers. The function mapping specifies
   * which function MediaTailor executes at each lifecycle hook during ad insertion. Valid keys are
   * PRE_SESSION_INITIALIZATION, PRE_ADS_REQUEST, POST_ADS_RESPONSE, and PRE_MANIFEST_INSERTION. For
   * more information, see Functions lifecycle hooks in the MediaTailor User Guide.
   */
  functionMapping?: Record<string, string>;
  adsPersonalizationTimeouts?: AdsPersonalizationTimeouts;
  adsPersonalizationConcurrency?: AdsPersonalizationConcurrency;
  beaconingConfiguration?: BeaconingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const playbackConfigurationRequestSchema: Schema<PlaybackConfigurationRequest> =
  s.object<PlaybackConfigurationRequest>(
    {
      adDecisionServerUrl: s.optional(s.string()),
      availSuppression: s.optional(s.lazy(() => availSuppressionSchema)),
      bumper: s.optional(s.lazy(() => bumperSchema)),
      cdnConfiguration: s.optional(s.lazy(() => cdnConfigurationSchema)),
      configurationAliases: s.optional(s.record(s.string(), s.string())),
      dashConfiguration: s.optional(s.lazy(() => dashConfigurationForPutSchema)),
      insertionMode: s.optional(s.lazy(() => insertionModeSchema)),
      livePreRollConfiguration: s.optional(s.lazy(() => livePreRollConfigurationSchema)),
      manifestProcessingRules: s.optional(s.lazy(() => manifestProcessingRulesSchema)),
      name: s.string(),
      personalizationThresholdSeconds: s.optional(s.int()),
      slateAdUrl: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      transcodeProfileName: s.optional(s.string()),
      videoContentSourceUrl: s.optional(s.string()),
      adConditioningConfiguration: s.optional(s.lazy(() => adConditioningConfigurationSchema)),
      adDecisionServerConfiguration: s.optional(s.lazy(() => adDecisionServerConfigurationSchema)),
      yieldOptimizationConfiguration: s.optional(s.lazy(() => yieldOptimizationConfigurationSchema)),
      functionMapping: s.optional(s.record(s.string(), s.string())),
      adsPersonalizationTimeouts: s.optional(s.lazy(() => adsPersonalizationTimeoutsSchema)),
      adsPersonalizationConcurrency: s.optional(s.lazy(() => adsPersonalizationConcurrencySchema)),
      beaconingConfiguration: s.optional(s.lazy(() => beaconingConfigurationSchema)),
      _keysMap: {
        adDecisionServerUrl: "AdDecisionServerUrl",
        availSuppression: "AvailSuppression",
        bumper: "Bumper",
        cdnConfiguration: "CdnConfiguration",
        configurationAliases: "ConfigurationAliases",
        dashConfiguration: "DashConfiguration",
        insertionMode: "InsertionMode",
        livePreRollConfiguration: "LivePreRollConfiguration",
        manifestProcessingRules: "ManifestProcessingRules",
        name: "Name",
        personalizationThresholdSeconds: "PersonalizationThresholdSeconds",
        slateAdUrl: "SlateAdUrl",
        tags: "Tags",
        transcodeProfileName: "TranscodeProfileName",
        videoContentSourceUrl: "VideoContentSourceUrl",
        adConditioningConfiguration: "AdConditioningConfiguration",
        adDecisionServerConfiguration: "AdDecisionServerConfiguration",
        yieldOptimizationConfiguration: "YieldOptimizationConfiguration",
        functionMapping: "FunctionMapping",
        adsPersonalizationTimeouts: "AdsPersonalizationTimeouts",
        adsPersonalizationConcurrency: "AdsPersonalizationConcurrency",
        beaconingConfiguration: "BeaconingConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
