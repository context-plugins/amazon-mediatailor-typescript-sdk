import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChannelPolicyRequest = {
  /** Adds an IAM role that determines the permissions of your channel. */
  policy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelPolicyRequestSchema: Schema<ChannelPolicyRequest> = s.object<ChannelPolicyRequest>(
  {
    policy: s.string(),
    _keysMap: {
      policy: "Policy",
    },
  },
  { additionalProperties: s.json() },
);
