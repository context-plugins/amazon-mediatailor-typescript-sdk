import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  adSequencingModePreRollVastResponseSchema,
  type AdSequencingModePreRollVastResponse,
} from "./ad-sequencing-mode-pre-roll-vast-response.js";

export type PreRollVastResponse = {
  /**
   * The ad sequencing mode for live pre-roll ads. FOLLOW_AD_SEQUENCE inserts sequenced ads in
   * increasing order and uses standalone ads only as replacements when a sequenced ad fails.
   * IGNORE_AD_SEQUENCE inserts ads in the order they appear in the VAST response, regardless of
   * sequence attributes. The default behavior is IGNORE_AD_SEQUENCE.
   */
  adSequencingMode?: AdSequencingModePreRollVastResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const preRollVastResponseSchema: Schema<PreRollVastResponse> = s.object<PreRollVastResponse>(
  {
    adSequencingMode: s.optional(s.lazy(() => adSequencingModePreRollVastResponseSchema)),
    _keysMap: {
      adSequencingMode: "AdSequencingMode",
    },
  },
  { additionalProperties: s.json() },
);
