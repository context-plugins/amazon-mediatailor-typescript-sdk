import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecretsManagerAccessTokenConfiguration = {
  /**
   * The name of the HTTP header used to supply the access token in requests to the source location.
   */
  headerName?: string;
  /**
   * The Amazon Resource Name (ARN) of the AWS Secrets Manager secret that contains the access
   * token.
   */
  secretArn?: string;
  /**
   * The AWS Secrets Manager SecretString key associated with the access token. MediaTailor uses the
   * key to look up SecretString key and value pair containing the access token.
   */
  secretStringKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secretsManagerAccessTokenConfigurationSchema: Schema<SecretsManagerAccessTokenConfiguration> =
  s.object<SecretsManagerAccessTokenConfiguration>(
    {
      headerName: s.optional(s.string()),
      secretArn: s.optional(s.string()),
      secretStringKey: s.optional(s.string()),
      _keysMap: {
        headerName: "HeaderName",
        secretArn: "SecretArn",
        secretStringKey: "SecretStringKey",
      },
    },
    { additionalProperties: s.json() },
  );
