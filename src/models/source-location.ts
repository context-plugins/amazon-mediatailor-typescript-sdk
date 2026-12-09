import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessConfigurationSchema, type AccessConfiguration } from "./access-configuration.js";
import {
  defaultSegmentDeliveryConfigurationSchema,
  type DefaultSegmentDeliveryConfiguration,
} from "./default-segment-delivery-configuration.js";
import { httpConfigurationSchema, type HttpConfiguration } from "./http-configuration.js";
import {
  segmentDeliveryConfigurationSchema,
  type SegmentDeliveryConfiguration,
} from "./segment-delivery-configuration.js";

export type SourceLocation = {
  accessConfiguration?: AccessConfiguration;
  /** The ARN of the SourceLocation. */
  arn: string;
  /** The timestamp that indicates when the source location was created. */
  creationTime?: Date;
  defaultSegmentDeliveryConfiguration?: DefaultSegmentDeliveryConfiguration;
  httpConfiguration: HttpConfiguration;
  /** The timestamp that indicates when the source location was last modified. */
  lastModifiedTime?: Date;
  /** The segment delivery configurations for the source location. */
  segmentDeliveryConfigurations?: SegmentDeliveryConfiguration[];
  /** The name of the source location. */
  sourceLocationName: string;
  /**
   * The tags assigned to the source location. Tags are key-value pairs that you can associate with
   * Amazon resources to help with organization, access control, and cost tracking. For more
   * information, see Tagging AWS Elemental MediaTailor Resources.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceLocationSchema: Schema<SourceLocation> = s.object<SourceLocation>(
  {
    accessConfiguration: s.optional(s.lazy(() => accessConfigurationSchema)),
    arn: s.string(),
    creationTime: s.optional(s.dateTime()),
    defaultSegmentDeliveryConfiguration: s.optional(s.lazy(() => defaultSegmentDeliveryConfigurationSchema)),
    httpConfiguration: httpConfigurationSchema,
    lastModifiedTime: s.optional(s.dateTime()),
    segmentDeliveryConfigurations: s.optional(s.array(s.lazy(() => segmentDeliveryConfigurationSchema))),
    sourceLocationName: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      accessConfiguration: "AccessConfiguration",
      arn: "Arn",
      creationTime: "CreationTime",
      defaultSegmentDeliveryConfiguration: "DefaultSegmentDeliveryConfiguration",
      httpConfiguration: "HttpConfiguration",
      lastModifiedTime: "LastModifiedTime",
      segmentDeliveryConfigurations: "SegmentDeliveryConfigurations",
      sourceLocationName: "SourceLocationName",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
