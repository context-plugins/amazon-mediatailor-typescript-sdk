import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { adSequencingModeSchema, type AdSequencingMode } from "./ad-sequencing-mode.js";

export type VastResponse = {
  /**
   * The ad sequencing mode that controls how MediaTailor handles sequenced and standalone ads in
   * VAST responses. FOLLOW_AD_SEQUENCE inserts sequenced ads in increasing order for both live and
   * VOD workflows, using standalone ads only as replacements when a sequenced ad fails.
   * FOLLOW_AD_SEQUENCE_ONLY_LIVE enables ad sequencing for live workflows only.
   * FOLLOW_AD_SEQUENCE_ONLY_VOD enables ad sequencing for VOD workflows only. IGNORE_AD_SEQUENCE
   * inserts ads in the order they appear in the VAST response, regardless of sequence attributes.
   * The default behavior is IGNORE_AD_SEQUENCE.
   */
  adSequencingMode?: AdSequencingMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vastResponseSchema: Schema<VastResponse> = s.object<VastResponse>(
  {
    adSequencingMode: s.optional(s.lazy(() => adSequencingModeSchema)),
    _keysMap: {
      adSequencingMode: "AdSequencingMode",
    },
  },
  { additionalProperties: s.json() },
);
