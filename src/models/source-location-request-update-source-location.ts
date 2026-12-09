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

export type SourceLocationRequestUpdateSourceLocation = {
  accessConfiguration?: AccessConfiguration;
  defaultSegmentDeliveryConfiguration?: DefaultSegmentDeliveryConfiguration;
  httpConfiguration: HttpConfiguration;
  /** A list of the segment delivery configurations associated with this resource. */
  segmentDeliveryConfigurations?: SegmentDeliveryConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceLocationRequestUpdateSourceLocationSchema: Schema<SourceLocationRequestUpdateSourceLocation> =
  s.object<SourceLocationRequestUpdateSourceLocation>(
    {
      accessConfiguration: s.optional(s.lazy(() => accessConfigurationSchema)),
      defaultSegmentDeliveryConfiguration: s.optional(
        s.lazy(() => defaultSegmentDeliveryConfigurationSchema),
      ),
      httpConfiguration: httpConfigurationSchema,
      segmentDeliveryConfigurations: s.optional(s.array(s.lazy(() => segmentDeliveryConfigurationSchema))),
      _keysMap: {
        accessConfiguration: "AccessConfiguration",
        defaultSegmentDeliveryConfiguration: "DefaultSegmentDeliveryConfiguration",
        httpConfiguration: "HttpConfiguration",
        segmentDeliveryConfigurations: "SegmentDeliveryConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
