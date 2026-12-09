import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether MediaTailor includes its beacons in the ad tracking response. Valid values,
 * which are case-sensitive: INSIGHTS – MediaTailor includes its beacons in the ad tracking
 * response. DISABLED – MediaTailor doesn't include its beacons in the ad tracking response. If you
 * send a ClientSide object, this setting is required. If you omit BeaconingConfiguration or
 * ClientSide entirely, MediaTailor uses INSIGHTS. PutPlaybackConfiguration replaces the whole
 * playback configuration. To keep beaconing off, include DISABLED in every subsequent write.
 */
export const ReportingMode = {
  Disabled: "DISABLED",
  Insights: "INSIGHTS",
} as const;
export type ReportingMode = (typeof ReportingMode)[keyof typeof ReportingMode] | (string & {});

export const reportingModeSchema: EnumSchema<ReportingMode> = s.enumOf<ReportingMode>(ReportingMode);
