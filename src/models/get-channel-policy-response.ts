import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetChannelPolicyResponse = {
  /** The IAM policy for the channel. IAM policies are used to control access to your channel. */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getChannelPolicyResponseSchema: Schema<GetChannelPolicyResponse> =
  s.object<GetChannelPolicyResponse>(
    {
      policy: s.optional(s.string()),
      _keysMap: {
        policy: "Policy",
      },
    },
    { additionalProperties: s.json() },
  );
