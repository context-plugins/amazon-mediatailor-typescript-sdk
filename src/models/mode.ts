import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sets the ad suppression mode. By default, ad suppression is off and all ad breaks are filled with
 * ads or slate. When Mode is set to BEHIND_LIVE_EDGE, ad suppression is active and MediaTailor
 * won't fill ad breaks on or behind the ad suppression Value time in the manifest lookback window.
 * When Mode is set to AFTER_LIVE_EDGE, ad suppression is active and MediaTailor won't fill ad
 * breaks that are within the live edge plus the avail suppression value.
 */
export const Mode = {
  Off: "OFF",
  BehindLiveEdge: "BEHIND_LIVE_EDGE",
  AfterLiveEdge: "AFTER_LIVE_EDGE",
} as const;
export type Mode = (typeof Mode)[keyof typeof Mode] | (string & {});

export const modeSchema: EnumSchema<Mode> = s.enumOf<Mode>(Mode);
