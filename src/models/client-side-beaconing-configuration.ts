import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalEventTypeSchema, type AdditionalEventType } from "./additional-event-type.js";
import { reportingModeSchema, type ReportingMode } from "./reporting-mode.js";

export type ClientSideBeaconingConfiguration = {
  /**
   * Specifies whether MediaTailor includes its beacons in the ad tracking response. Valid values,
   * which are case-sensitive: INSIGHTS – MediaTailor includes its beacons in the ad tracking
   * response. DISABLED – MediaTailor doesn't include its beacons in the ad tracking response. If
   * you send a ClientSide object, this setting is required. If you omit BeaconingConfiguration or
   * ClientSide entirely, MediaTailor uses INSIGHTS. PutPlaybackConfiguration replaces the whole
   * playback configuration. To keep beaconing off, include DISABLED in every subsequent write.
   */
  reportingMode: ReportingMode;
  /**
   * The player operation events to report on, in addition to the ad progress events that
   * MediaTailor always reports on. The default is an empty list. This parameter is valid only when
   * ReportingMode is INSIGHTS. MediaTailor rejects the request if you specify a value while
   * ReportingMode is DISABLED, or if you specify duplicate values.
   */
  additionalEventTypes?: AdditionalEventType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientSideBeaconingConfigurationSchema: Schema<ClientSideBeaconingConfiguration> =
  s.object<ClientSideBeaconingConfiguration>(
    {
      reportingMode: reportingModeSchema,
      additionalEventTypes: s.optional(s.array(s.lazy(() => additionalEventTypeSchema))),
      _keysMap: {
        reportingMode: "ReportingMode",
        additionalEventTypes: "AdditionalEventTypes",
      },
    },
    { additionalProperties: s.json() },
  );
