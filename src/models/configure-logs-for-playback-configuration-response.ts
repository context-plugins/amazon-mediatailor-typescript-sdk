import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adsInteractionLogSchema, type AdsInteractionLog } from "./ads-interaction-log.js";
import { enabledLoggingStrategySchema, type EnabledLoggingStrategy } from "./enabled-logging-strategy.js";
import {
  manifestServiceInteractionLogSchema,
  type ManifestServiceInteractionLog,
} from "./manifest-service-interaction-log.js";

export type ConfigureLogsForPlaybackConfigurationResponse = {
  /** The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account. */
  percentEnabled: number;
  /** The name of the playback configuration. */
  playbackConfigurationName?: string;
  /**
   * The method used for collecting logs from AWS Elemental MediaTailor. LEGACY_CLOUDWATCH indicates
   * that MediaTailor is sending logs directly to Amazon CloudWatch Logs. VENDED_LOGS indicates that
   * MediaTailor is sending logs to CloudWatch, which then vends the logs to your destination of
   * choice. Supported destinations are CloudWatch Logs log group, Amazon S3 bucket, and Amazon Data
   * Firehose stream.
   */
  enabledLoggingStrategies?: EnabledLoggingStrategy[];
  adsInteractionLog?: AdsInteractionLog;
  manifestServiceInteractionLog?: ManifestServiceInteractionLog;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configureLogsForPlaybackConfigurationResponseSchema: Schema<ConfigureLogsForPlaybackConfigurationResponse> =
  s.object<ConfigureLogsForPlaybackConfigurationResponse>(
    {
      percentEnabled: s.int(),
      playbackConfigurationName: s.optional(s.string()),
      enabledLoggingStrategies: s.optional(s.array(s.lazy(() => enabledLoggingStrategySchema))),
      adsInteractionLog: s.optional(s.lazy(() => adsInteractionLogSchema)),
      manifestServiceInteractionLog: s.optional(s.lazy(() => manifestServiceInteractionLogSchema)),
      _keysMap: {
        percentEnabled: "PercentEnabled",
        playbackConfigurationName: "PlaybackConfigurationName",
        enabledLoggingStrategies: "EnabledLoggingStrategies",
        adsInteractionLog: "AdsInteractionLog",
        manifestServiceInteractionLog: "ManifestServiceInteractionLog",
      },
    },
    { additionalProperties: s.json() },
  );
