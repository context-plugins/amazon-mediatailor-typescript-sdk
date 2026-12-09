import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fillPolicySchema, type FillPolicy } from "./fill-policy.js";
import { modeSchema, type Mode } from "./mode.js";

export type AvailSuppression = {
  /**
   * Sets the ad suppression mode. By default, ad suppression is off and all ad breaks are filled
   * with ads or slate. When Mode is set to BEHIND_LIVE_EDGE, ad suppression is active and
   * MediaTailor won't fill ad breaks on or behind the ad suppression Value time in the manifest
   * lookback window. When Mode is set to AFTER_LIVE_EDGE, ad suppression is active and MediaTailor
   * won't fill ad breaks that are within the live edge plus the avail suppression value.
   */
  mode?: Mode;
  /**
   * A live edge offset time in HH:MM:SS. MediaTailor won't fill ad breaks on or behind this time in
   * the manifest lookback window. If Value is set to 00:00:00, it is in sync with the live edge,
   * and MediaTailor won't fill any ad breaks on or behind the live edge. If you set a Value time,
   * MediaTailor won't fill any ad breaks on or behind this time in the manifest lookback window.
   * For example, if you set 00:45:00, then MediaTailor will fill ad breaks that occur within 45
   * minutes behind the live edge, but won't fill ad breaks on or behind 45 minutes behind the live
   * edge.
   */
  value?: string;
  /**
   * Defines the policy to apply to the avail suppression mode. BEHIND_LIVE_EDGE will always use the
   * full avail suppression policy. AFTER_LIVE_EDGE mode can be used to invoke partial ad break
   * fills when a session starts mid-break.
   */
  fillPolicy?: FillPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availSuppressionSchema: Schema<AvailSuppression> = s.object<AvailSuppression>(
  {
    mode: s.optional(s.lazy(() => modeSchema)),
    value: s.optional(s.string()),
    fillPolicy: s.optional(s.lazy(() => fillPolicySchema)),
    _keysMap: {
      mode: "Mode",
      value: "Value",
      fillPolicy: "FillPolicy",
    },
  },
  { additionalProperties: s.json() },
);
