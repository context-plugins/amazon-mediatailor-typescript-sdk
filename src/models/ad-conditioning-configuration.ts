import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  streamingMediaFileConditioningSchema,
  type StreamingMediaFileConditioning,
} from "./streaming-media-file-conditioning.js";

export type AdConditioningConfiguration = {
  /**
   * For ads that have media files with streaming delivery and supported file extensions, indicates
   * what transcoding action MediaTailor takes when it first receives these ads from the ADS.
   * TRANSCODE indicates that MediaTailor must transcode the ads. NONE indicates that you have
   * already transcoded the ads outside of MediaTailor and don't need them transcoded as part of the
   * ad insertion workflow. For more information about ad conditioning see Using preconditioned ads
   * in the Elemental MediaTailor user guide.
   */
  streamingMediaFileConditioning: StreamingMediaFileConditioning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adConditioningConfigurationSchema: Schema<AdConditioningConfiguration> =
  s.object<AdConditioningConfiguration>(
    {
      streamingMediaFileConditioning: streamingMediaFileConditioningSchema,
      _keysMap: {
        streamingMediaFileConditioning: "StreamingMediaFileConditioning",
      },
    },
    { additionalProperties: s.json() },
  );
