import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessTypeSchema, type AccessType } from "./access-type.js";
import {
  secretsManagerAccessTokenConfigurationSchema,
  type SecretsManagerAccessTokenConfiguration,
} from "./secrets-manager-access-token-configuration.js";

export type AccessConfiguration = {
  /**
   * The type of authentication used to access content from HttpConfiguration::BaseUrl on your
   * source location. S3_SIGV4 - AWS Signature Version 4 authentication for Amazon S3 hosted
   * virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can
   * use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source
   * content is stored. Your MediaTailor source location baseURL must follow the S3 virtual
   * hosted-style request URL format. For example,
   * https://bucket-name.s3.Region.amazonaws.com/key-name. Before you can use S3_SIGV4, you must
   * meet these r
   */
  accessType?: AccessType;
  secretsManagerAccessTokenConfiguration?: SecretsManagerAccessTokenConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessConfigurationSchema: Schema<AccessConfiguration> = s.object<AccessConfiguration>(
  {
    accessType: s.optional(s.lazy(() => accessTypeSchema)),
    secretsManagerAccessTokenConfiguration: s.optional(
      s.lazy(() => secretsManagerAccessTokenConfigurationSchema),
    ),
    _keysMap: {
      accessType: "AccessType",
      secretsManagerAccessTokenConfiguration: "SecretsManagerAccessTokenConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
