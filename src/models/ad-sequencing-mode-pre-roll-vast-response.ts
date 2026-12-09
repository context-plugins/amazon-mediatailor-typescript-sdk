import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The ad sequencing mode for live pre-roll ads. FOLLOW_AD_SEQUENCE inserts sequenced ads in
 * increasing order and uses standalone ads only as replacements when a sequenced ad fails.
 * IGNORE_AD_SEQUENCE inserts ads in the order they appear in the VAST response, regardless of
 * sequence attributes. The default behavior is IGNORE_AD_SEQUENCE.
 */
export const AdSequencingModePreRollVastResponse = {
  FollowAdSequence: "FOLLOW_AD_SEQUENCE",
  IgnoreAdSequence: "IGNORE_AD_SEQUENCE",
} as const;
export type AdSequencingModePreRollVastResponse =
  | (typeof AdSequencingModePreRollVastResponse)[keyof typeof AdSequencingModePreRollVastResponse]
  | (string & {});

export const adSequencingModePreRollVastResponseSchema: EnumSchema<AdSequencingModePreRollVastResponse> =
  s.enumOf<AdSequencingModePreRollVastResponse>(AdSequencingModePreRollVastResponse);
