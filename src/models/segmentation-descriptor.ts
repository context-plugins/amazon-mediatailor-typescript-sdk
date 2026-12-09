import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SegmentationDescriptor = {
  /**
   * The Event Identifier to assign to the segmentation_descriptor.segmentation_event_id message, as
   * defined in section 10.3.3.1 of the 2022 SCTE-35 specification. The default value is 1.
   */
  segmentationEventId?: number;
  /**
   * The Upid Type to assign to the segmentation_descriptor.segmentation_upid_type message, as
   * defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and
   * 256, inclusive. The default value is 14.
   */
  segmentationUpidType?: number;
  /**
   * The Upid to assign to the segmentation_descriptor.segmentation_upid message, as defined in
   * section 10.3.3.1 of the 2022 SCTE-35 specification. The value must be a hexadecimal string
   * containing only the characters 0 though 9 and A through F. The default value is "" (an empty
   * string).
   */
  segmentationUpid?: string;
  /**
   * The Type Identifier to assign to the segmentation_descriptor.segmentation_type_id message, as
   * defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and
   * 256, inclusive. The default value is 48.
   */
  segmentationTypeId?: number;
  /**
   * The segment number to assign to the segmentation_descriptor.segment_num message, as defined in
   * section 10.3.3.1 of the 2022 SCTE-35 specification Values must be between 0 and 256, inclusive.
   * The default value is 0.
   */
  segmentNum?: number;
  /**
   * The number of segments expected, which is assigned to the
   * segmentation_descriptor.segments_expectedS message, as defined in section 10.3.3.1 of the 2022
   * SCTE-35 specification Values must be between 0 and 256, inclusive. The default value is 0.
   */
  segmentsExpected?: number;
  /**
   * The sub-segment number to assign to the segmentation_descriptor.sub_segment_num message, as
   * defined in section 10.3.3.1 of the 2022 SCTE-35 specification. Values must be between 0 and
   * 256, inclusive. The defualt value is null.
   */
  subSegmentNum?: number;
  /**
   * The number of sub-segments expected, which is assigned to the
   * segmentation_descriptor.sub_segments_expected message, as defined in section 10.3.3.1 of the
   * 2022 SCTE-35 specification. Values must be between 0 and 256, inclusive. The default value is
   * null.
   */
  subSegmentsExpected?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentationDescriptorSchema: Schema<SegmentationDescriptor> = s.object<SegmentationDescriptor>(
  {
    segmentationEventId: s.optional(s.int()),
    segmentationUpidType: s.optional(s.int()),
    segmentationUpid: s.optional(s.string()),
    segmentationTypeId: s.optional(s.int()),
    segmentNum: s.optional(s.int()),
    segmentsExpected: s.optional(s.int()),
    subSegmentNum: s.optional(s.int()),
    subSegmentsExpected: s.optional(s.int()),
    _keysMap: {
      segmentationEventId: "SegmentationEventId",
      segmentationUpidType: "SegmentationUpidType",
      segmentationUpid: "SegmentationUpid",
      segmentationTypeId: "SegmentationTypeId",
      segmentNum: "SegmentNum",
      segmentsExpected: "SegmentsExpected",
      subSegmentNum: "SubSegmentNum",
      subSegmentsExpected: "SubSegmentsExpected",
    },
  },
  { additionalProperties: s.json() },
);
