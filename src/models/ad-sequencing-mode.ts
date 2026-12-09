import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The ad sequencing mode that controls how MediaTailor handles sequenced and standalone ads in VAST
 * responses. FOLLOW_AD_SEQUENCE inserts sequenced ads in increasing order for both live and VOD
 * workflows, using standalone ads only as replacements when a sequenced ad fails.
 * FOLLOW_AD_SEQUENCE_ONLY_LIVE enables ad sequencing for live workflows only.
 * FOLLOW_AD_SEQUENCE_ONLY_VOD enables ad sequencing for VOD workflows only. IGNORE_AD_SEQUENCE
 * inserts ads in the order they appear in the VAST response, regardless of sequence attributes. The
 * default behavior is IGNORE_AD_SEQUENCE.
 */
export const AdSequencingMode = {
  FollowAdSequence: "FOLLOW_AD_SEQUENCE",
  IgnoreAdSequence: "IGNORE_AD_SEQUENCE",
  FollowAdSequenceOnlyLive: "FOLLOW_AD_SEQUENCE_ONLY_LIVE",
  FollowAdSequenceOnlyVod: "FOLLOW_AD_SEQUENCE_ONLY_VOD",
} as const;
export type AdSequencingMode = (typeof AdSequencingMode)[keyof typeof AdSequencingMode] | (string & {});

export const adSequencingModeSchema: EnumSchema<AdSequencingMode> =
  s.enumOf<AdSequencingMode>(AdSequencingMode);
