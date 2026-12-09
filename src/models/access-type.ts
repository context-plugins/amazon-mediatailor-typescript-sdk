import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of authentication used to access content from HttpConfiguration::BaseUrl on your source
 * location. S3_SIGV4 - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style
 * access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS
 * Signature Version 4 (SigV4) authentication to access the bucket where your source content is
 * stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request
 * URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name. Before you can use
 * S3_SIGV4, you must meet these r
 */
export const AccessType = {
  S3Sigv4: "S3_SIGV4",
  SecretsManagerAccessToken: "SECRETS_MANAGER_ACCESS_TOKEN",
  AutodetectSigv4: "AUTODETECT_SIGV4",
} as const;
export type AccessType = (typeof AccessType)[keyof typeof AccessType] | (string & {});

export const accessTypeSchema: EnumSchema<AccessType> = s.enumOf<AccessType>(AccessType);
