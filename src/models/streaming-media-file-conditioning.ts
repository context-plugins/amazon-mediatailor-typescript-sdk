import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For ads that have media files with streaming delivery and supported file extensions, indicates
 * what transcoding action MediaTailor takes when it first receives these ads from the ADS.
 * TRANSCODE indicates that MediaTailor must transcode the ads. NONE indicates that you have already
 * transcoded the ads outside of MediaTailor and don't need them transcoded as part of the ad
 * insertion workflow. For more information about ad conditioning see Using preconditioned ads in
 * the Elemental MediaTailor user guide.
 */
export const StreamingMediaFileConditioning = {
  Transcode: "TRANSCODE",
  None: "NONE",
} as const;
export type StreamingMediaFileConditioning =
  | (typeof StreamingMediaFileConditioning)[keyof typeof StreamingMediaFileConditioning]
  | (string & {});

export const streamingMediaFileConditioningSchema: EnumSchema<StreamingMediaFileConditioning> =
  s.enumOf<StreamingMediaFileConditioning>(StreamingMediaFileConditioning);
