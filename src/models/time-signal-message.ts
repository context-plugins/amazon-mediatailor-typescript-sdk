import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { segmentationDescriptorSchema, type SegmentationDescriptor } from "./segmentation-descriptor.js";

export type TimeSignalMessage = {
  /**
   * The configurations for the SCTE-35 segmentation_descriptor message(s) sent with the time_signal
   * message.
   */
  segmentationDescriptors?: SegmentationDescriptor[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeSignalMessageSchema: Schema<TimeSignalMessage> = s.object<TimeSignalMessage>(
  {
    segmentationDescriptors: s.optional(s.array(s.lazy(() => segmentationDescriptorSchema))),
    _keysMap: {
      segmentationDescriptors: "SegmentationDescriptors",
    },
  },
  { additionalProperties: s.json() },
);
