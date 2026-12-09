import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adsInteractionLogSchema, type AdsInteractionLog } from "./ads-interaction-log.js";
import { enabledLoggingStrategySchema, type EnabledLoggingStrategy } from "./enabled-logging-strategy.js";
import {
  manifestServiceInteractionLogSchema,
  type ManifestServiceInteractionLog,
} from "./manifest-service-interaction-log.js";

export type LogConfiguration = {
  /**
   * The percentage of session logs that MediaTailor sends to your configured log destination. For
   * example, if your playback configuration has 1000 sessions and percentEnabled is set to 60,
   * MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at
   * random which of the playback configuration sessions to send logs for. If you want to view logs
   * for a specific session, you can use the debug log mode. Valid values: 0 - 100
   */
  percentEnabled: number;
  /**
   * The method used for collecting logs from AWS Elemental MediaTailor. LEGACY_CLOUDWATCH indicates
   * that MediaTailor is sending logs directly to Amazon CloudWatch Logs. VENDED_LOGS indicates that
   * MediaTailor is sending logs to CloudWatch, which then vends the logs to your destination of
   * choice. Supported destinations are CloudWatch Logs log group, Amazon S3 bucket, and Amazon Data
   * Firehose stream.
   */
  enabledLoggingStrategies: EnabledLoggingStrategy[];
  adsInteractionLog?: AdsInteractionLog;
  manifestServiceInteractionLog?: ManifestServiceInteractionLog;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logConfigurationSchema: Schema<LogConfiguration> = s.object<LogConfiguration>(
  {
    percentEnabled: s.int(),
    enabledLoggingStrategies: s.array(s.lazy(() => enabledLoggingStrategySchema)),
    adsInteractionLog: s.optional(s.lazy(() => adsInteractionLogSchema)),
    manifestServiceInteractionLog: s.optional(s.lazy(() => manifestServiceInteractionLogSchema)),
    _keysMap: {
      percentEnabled: "PercentEnabled",
      enabledLoggingStrategies: "EnabledLoggingStrategies",
      adsInteractionLog: "AdsInteractionLog",
      manifestServiceInteractionLog: "ManifestServiceInteractionLog",
    },
  },
  { additionalProperties: s.json() },
);
