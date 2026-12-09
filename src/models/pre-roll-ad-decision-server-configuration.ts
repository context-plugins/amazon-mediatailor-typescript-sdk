import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { preRollVastResponseSchema, type PreRollVastResponse } from "./pre-roll-vast-response.js";

export type PreRollAdDecisionServerConfiguration = {
  vastResponse?: PreRollVastResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const preRollAdDecisionServerConfigurationSchema: Schema<PreRollAdDecisionServerConfiguration> =
  s.object<PreRollAdDecisionServerConfiguration>(
    {
      vastResponse: s.optional(s.lazy(() => preRollVastResponseSchema)),
      _keysMap: {
        vastResponse: "VastResponse",
      },
    },
    { additionalProperties: s.json() },
  );
